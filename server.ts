import express from 'express';
import path from 'path';
import crypto from 'crypto';
import {
  readStore,
  writeStore,
  type InquiryStatus,
  type NewsArticleRecord,
  type ProductRecord,
  type TeamMemberRecord,
} from './server/storage.ts';
import {
  claimInitialAdminPassword,
  createSessionToken,
  getAuthStatus,
  requireAdminAuth,
  verifyAdminPassword,
} from './server/auth.ts';

const PORT = 3000;

const PRODUCT_CATEGORIES = new Set<ProductRecord['category']>([
  'Thùng Carton RSC & Wrap Around',
  'Tấm Sóng Kỹ Thuật',
  'Bao Bì Trưng Bày & Sáng Tạo',
  'Giải Pháp Xanh Bền Vững',
]);

const FLUTE_GROUPS = new Set<ProductRecord['fluteGroup']>([
  'Sóng A / AA / AB',
  'Sóng B / C / CB',
  'Sóng E / EB',
]);

const NEWS_CATEGORIES = new Set<NewsArticleRecord['category']>([
  'Phát triển bền vững',
  'Sự kiện & Triển lãm',
  'Văn hóa doanh nghiệp',
]);

const INQUIRY_STATUSES = new Set<InquiryStatus>([
  'Mới tiếp nhận',
  'Đang tư vấn',
  'Đã báo giá',
]);

function sanitizeSlug(input: string, fallbackPrefix: string): string {
  const slug = input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 64);
  return slug || `${fallbackPrefix}-${crypto.randomBytes(3).toString('hex')}`;
}

function isSafeImageUrl(url: unknown): url is string {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/src/assets/images/') && !trimmed.includes('..')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function asTrimmedString(val: unknown, maxLen = 500): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // =========================================================================
  // PUBLIC API ROUTES (/api/public/*)
  // =========================================================================

  app.get('/api/public/overview', (_req, res) => {
    const store = readStore();
    res.json({
      products: store.products,
      news: store.news,
      team: store.team,
      branches: store.branches,
    });
  });

  app.get('/api/public/products', (_req, res) => {
    const store = readStore();
    res.json({ products: store.products });
  });

  app.get('/api/public/news', (_req, res) => {
    const store = readStore();
    res.json({ news: store.news });
  });

  app.get('/api/public/team', (_req, res) => {
    const store = readStore();
    res.json({ team: store.team, branches: store.branches });
  });

  app.post('/api/public/inquiries', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const fullName = asTrimmedString(body.fullName, 120);
    const company = asTrimmedString(body.company, 160);
    const email = asTrimmedString(body.email, 160);
    const phone = asTrimmedString(body.phone, 32);
    const branchId = asTrimmedString(body.branchId, 64);
    const productInterest = asTrimmedString(body.productInterest, 200);
    const monthlyVolume = asTrimmedString(body.monthlyVolume, 100);
    const message = asTrimmedString(body.message, 2000);

    if (!fullName) {
      res.status(400).json({ error: 'Vui lòng nhập họ và tên người liên hệ.' });
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Địa chỉ email chưa đúng định dạng.' });
      return;
    }
    const cleanPhone = phone.replace(/[\s.-]/g, '');
    if (cleanPhone.length < 9 || !/^\+?\d+$/.test(cleanPhone)) {
      res.status(400).json({ error: 'Số điện thoại không hợp lệ.' });
      return;
    }
    if (message.length < 10) {
      res.status(400).json({ error: 'Nội dung yêu cầu phải có ít nhất 10 ký tự.' });
      return;
    }

    const store = readStore();
    const branch = store.branches.find((b) => b.id === branchId) ?? store.branches[0];
    const codeNumber = String(140 + store.inquiries.length + 1).padStart(4, '0');
    const inquiry = {
      id: `inq-${crypto.randomBytes(6).toString('hex')}`,
      code: `OJT-2026-${codeNumber}`,
      fullName,
      company: company || 'Khách hàng doanh nghiệp',
      email,
      phone,
      branchId: branch.id,
      branchName: branch.name,
      productInterest: productInterest || 'Tư vấn giải pháp bao bì',
      monthlyVolume: monthlyVolume || 'Chưa xác định',
      message,
      status: 'Mới tiếp nhận' as InquiryStatus,
      createdAt: new Date().toISOString(),
    };

    store.inquiries.unshift(inquiry);
    writeStore(store);

    res.status(201).json({
      inquiry: {
        code: inquiry.code,
        branchName: inquiry.branchName,
        createdAt: inquiry.createdAt,
      },
    });
  });

  // =========================================================================
  // ADMIN AUTH ROUTES (/api/admin/auth/*)
  // =========================================================================

  app.get('/api/admin/auth/status', (_req, res) => {
    res.json(getAuthStatus());
  });

  app.post('/api/admin/auth/setup', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const password = typeof body.password === 'string' ? body.password.trim() : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Mật khẩu quản trị phải có độ dài từ 8 đến 128 ký tự.' });
      return;
    }
    const result = claimInitialAdminPassword(password);
    if (!result.ok) {
      res.status(409).json({ error: result.error });
      return;
    }
    const session = createSessionToken();
    res.status(201).json(session);
  });

  app.post('/api/admin/auth/login', (req, res) => {
    const status = getAuthStatus();
    if (status.setupRequired) {
      res.status(409).json({ error: 'Chưa thiết lập mật khẩu quản trị lần đầu.' });
      return;
    }
    const body = req.body as Record<string, unknown>;
    const password = typeof body.password === 'string' ? body.password.trim() : '';
    if (!password || !verifyAdminPassword(password)) {
      res.status(401).json({ error: 'Mật khẩu quản trị không chính xác.' });
      return;
    }
    const session = createSessionToken();
    res.json(session);
  });

  // =========================================================================
  // PROTECTED ADMIN CRUD ROUTES (/api/admin/*)
  // =========================================================================

  app.get('/api/admin/dashboard', requireAdminAuth, (_req, res) => {
    const store = readStore();
    const newInquiries = store.inquiries.filter((i) => i.status === 'Mới tiếp nhận').length;
    res.json({
      stats: {
        productsCount: store.products.length,
        newsCount: store.news.length,
        teamCount: store.team.length,
        branchesCount: store.branches.length,
        totalInquiries: store.inquiries.length,
        newInquiries,
      },
      inquiries: store.inquiries,
      products: store.products,
      news: store.news,
      team: store.team,
      branches: store.branches,
    });
  });

  // --- Inquiries Management ---
  app.patch('/api/admin/inquiries/:id', requireAdminAuth, (req, res) => {
    const id = req.params.id;
    const status = (req.body as Record<string, unknown>).status as InquiryStatus;
    if (!INQUIRY_STATUSES.has(status)) {
      res.status(400).json({ error: 'Trạng thái xử lý không hợp lệ.' });
      return;
    }
    const store = readStore();
    const target = store.inquiries.find((i) => i.id === id);
    if (!target) {
      res.status(404).json({ error: 'Không tìm thấy yêu cầu báo giá.' });
      return;
    }
    target.status = status;
    writeStore(store);
    res.json({ inquiry: target });
  });

  app.delete('/api/admin/inquiries/:id', requireAdminAuth, (req, res) => {
    const id = req.params.id;
    const store = readStore();
    const before = store.inquiries.length;
    store.inquiries = store.inquiries.filter((i) => i.id !== id);
    if (store.inquiries.length === before) {
      res.status(404).json({ error: 'Không tìm thấy yêu cầu báo giá.' });
      return;
    }
    writeStore(store);
    res.json({ deleted: true });
  });

  // --- Products CRUD ---
  app.post('/api/admin/products', requireAdminAuth, (req, res) => {
    const body = req.body as Record<string, unknown>;
    const name = asTrimmedString(body.name, 160);
    const category = body.category as ProductRecord['category'];
    const fluteGroup = body.fluteGroup as ProductRecord['fluteGroup'];
    const summary = asTrimmedString(body.summary, 600);
    const specs = asTrimmedString(body.specs, 200);
    const td = (body.technicalDetails ?? {}) as Record<string, unknown>;

    if (!name || !summary || !PRODUCT_CATEGORIES.has(category) || !FLUTE_GROUPS.has(fluteGroup)) {
      res.status(400).json({ error: 'Dữ liệu sản phẩm chưa đầy đủ hoặc không hợp lệ.' });
      return;
    }

    const store = readStore();
    const baseSlug = sanitizeSlug(name, 'san-pham');
    const uniqueId = store.products.some((p) => p.id === baseSlug)
      ? `${baseSlug}-${crypto.randomBytes(2).toString('hex')}`
      : baseSlug;

    const svgType = body.svgDiagramType;
    const validSvg =
      svgType === 'flute' || svgType === 'diecut' || svgType === 'cushion' || svgType === 'fsc-roll'
        ? svgType
        : 'flute';

    const newProduct: ProductRecord = {
      id: uniqueId,
      name,
      category,
      fluteGroup,
      summary,
      specs: specs || `${fluteGroup} · Tiêu chuẩn Ojitex`,
      image: isSafeImageUrl(body.image) ? body.image.trim() : undefined,
      svgDiagramType: isSafeImageUrl(body.image) ? undefined : validSvg,
      technicalDetails: {
        fluteStructure: asTrimmedString(td.fluteStructure, 200) || fluteGroup,
        gsmRange: asTrimmedString(td.gsmRange, 160) || '125 gsm – 250 gsm',
        compression: asTrimmedString(td.compression, 240) || 'Kiểm định lực nén JIS/ASTM',
        printing: asTrimmedString(td.printing, 240) || 'In Flexo mực gốc nước',
        applications: asTrimmedString(td.applications, 240) || 'Công nghiệp & Xuất khẩu',
        certifications: asTrimmedString(td.certifications, 160) || 'ISO 9001 · ISO 14001 · SMETA',
      },
    };

    store.products.unshift(newProduct);
    writeStore(store);
    res.status(201).json({ product: newProduct });
  });

  app.put('/api/admin/products/:id', requireAdminAuth, (req, res) => {
    const id = req.params.id;
    const body = req.body as Record<string, unknown>;
    const store = readStore();
    const index = store.products.findIndex((p) => p.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Không tìm thấy sản phẩm.' });
      return;
    }

    const current = store.products[index];
    const name = asTrimmedString(body.name, 160) || current.name;
    const category = PRODUCT_CATEGORIES.has(body.category as ProductRecord['category'])
      ? (body.category as ProductRecord['category'])
      : current.category;
    const fluteGroup = FLUTE_GROUPS.has(body.fluteGroup as ProductRecord['fluteGroup'])
      ? (body.fluteGroup as ProductRecord['fluteGroup'])
      : current.fluteGroup;
    const summary = asTrimmedString(body.summary, 600) || current.summary;
    const specs = asTrimmedString(body.specs, 200) || current.specs;
    const td = (body.technicalDetails ?? {}) as Record<string, unknown>;

    const updated: ProductRecord = {
      ...current,
      name,
      category,
      fluteGroup,
      summary,
      specs,
      image:
        body.image === ''
          ? undefined
          : isSafeImageUrl(body.image)
            ? body.image.trim()
            : current.image,
      technicalDetails: {
        fluteStructure:
          asTrimmedString(td.fluteStructure, 200) || current.technicalDetails.fluteStructure,
        gsmRange: asTrimmedString(td.gsmRange, 160) || current.technicalDetails.gsmRange,
        compression: asTrimmedString(td.compression, 240) || current.technicalDetails.compression,
        printing: asTrimmedString(td.printing, 240) || current.technicalDetails.printing,
        applications: asTrimmedString(td.applications, 240) || current.technicalDetails.applications,
        certifications:
          asTrimmedString(td.certifications, 160) || current.technicalDetails.certifications,
      },
    };

    store.products[index] = updated;
    writeStore(store);
    res.json({ product: updated });
  });

  app.delete('/api/admin/products/:id', requireAdminAuth, (req, res) => {
    const id = req.params.id;
    const store = readStore();
    const before = store.products.length;
    store.products = store.products.filter((p) => p.id !== id);
    if (store.products.length === before) {
      res.status(404).json({ error: 'Không tìm thấy sản phẩm.' });
      return;
    }
    writeStore(store);
    res.json({ deleted: true });
  });

  // --- News CRUD ---
  app.post('/api/admin/news', requireAdminAuth, (req, res) => {
    const body = req.body as Record<string, unknown>;
    const title = asTrimmedString(body.title, 220);
    const category = body.category as NewsArticleRecord['category'];
    const excerpt = asTrimmedString(body.excerpt, 400);
    const date = asTrimmedString(body.date, 30) || new Date().toLocaleDateString('vi-VN');
    const readTime = asTrimmedString(body.readTime, 40) || '3 phút đọc';
    const rawContent = Array.isArray(body.content)
      ? body.content.map((c) => asTrimmedString(c, 2000)).filter(Boolean)
      : asTrimmedString(body.contentText, 6000)
          .split(/\n+/)
          .map((s) => s.trim())
          .filter(Boolean);

    if (!title || !excerpt || !NEWS_CATEGORIES.has(category) || rawContent.length === 0) {
      res.status(400).json({ error: 'Vui lòng nhập đầy đủ tiêu đề, chuyên mục, tóm tắt và nội dung.' });
      return;
    }

    const store = readStore();
    const baseSlug = sanitizeSlug(title, 'tin-tuc');
    const uniqueId = store.news.some((n) => n.id === baseSlug)
      ? `${baseSlug}-${crypto.randomBytes(2).toString('hex')}`
      : baseSlug;

    const newArticle: NewsArticleRecord = {
      id: uniqueId,
      title,
      category,
      date,
      readTime,
      excerpt,
      image: isSafeImageUrl(body.image) ? body.image.trim() : undefined,
      content: rawContent,
    };

    store.news.unshift(newArticle);
    writeStore(store);
    res.status(201).json({ article: newArticle });
  });

  app.put('/api/admin/news/:id', requireAdminAuth, (req, res) => {
    const id = req.params.id;
    const body = req.body as Record<string, unknown>;
    const store = readStore();
    const index = store.news.findIndex((n) => n.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Không tìm thấy bài viết.' });
      return;
    }

    const current = store.news[index];
    const parsedContent = Array.isArray(body.content)
      ? body.content.map((c) => asTrimmedString(c, 2000)).filter(Boolean)
      : typeof body.contentText === 'string'
        ? body.contentText
            .split(/\n+/)
            .map((s) => s.trim())
            .filter(Boolean)
        : current.content;

    const updated: NewsArticleRecord = {
      ...current,
      title: asTrimmedString(body.title, 220) || current.title,
      category: NEWS_CATEGORIES.has(body.category as NewsArticleRecord['category'])
        ? (body.category as NewsArticleRecord['category'])
        : current.category,
      date: asTrimmedString(body.date, 30) || current.date,
      readTime: asTrimmedString(body.readTime, 40) || current.readTime,
      excerpt: asTrimmedString(body.excerpt, 400) || current.excerpt,
      image:
        body.image === ''
          ? undefined
          : isSafeImageUrl(body.image)
            ? body.image.trim()
            : current.image,
      content: parsedContent.length > 0 ? parsedContent : current.content,
    };

    store.news[index] = updated;
    writeStore(store);
    res.json({ article: updated });
  });

  app.delete('/api/admin/news/:id', requireAdminAuth, (req, res) => {
    const id = req.params.id;
    const store = readStore();
    const before = store.news.length;
    store.news = store.news.filter((n) => n.id !== id);
    if (store.news.length === before) {
      res.status(404).json({ error: 'Không tìm thấy bài viết.' });
      return;
    }
    writeStore(store);
    res.json({ deleted: true });
  });

  // --- Team Members CRUD ---
  app.post('/api/admin/team', requireAdminAuth, (req, res) => {
    const body = req.body as Record<string, unknown>;
    const name = asTrimmedString(body.name, 140);
    const role = asTrimmedString(body.role, 140);
    const department = asTrimmedString(body.department, 120);
    const experience = asTrimmedString(body.experience, 160);
    const bio = asTrimmedString(body.bio, 500);

    if (!name || !role || !department || !bio) {
      res.status(400).json({ error: 'Vui lòng nhập đầy đủ thông tin thành viên.' });
      return;
    }

    const words = name.split(/\s+/).filter(Boolean);
    const computedInitials =
      asTrimmedString(body.initials, 4).toUpperCase() ||
      words
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() ?? '')
        .join('') ||
      'OJ';

    const store = readStore();
    const newMember: TeamMemberRecord = {
      id: `${sanitizeSlug(name, 'member')}-${crypto.randomBytes(2).toString('hex')}`,
      initials: computedInitials,
      name,
      role,
      department,
      experience: experience || 'Chuyên gia bao bì Ojitex Việt Nam',
      bio,
    };

    store.team.push(newMember);
    writeStore(store);
    res.status(201).json({ member: newMember });
  });

  app.delete('/api/admin/team/:id', requireAdminAuth, (req, res) => {
    const id = req.params.id;
    const store = readStore();
    const before = store.team.length;
    store.team = store.team.filter((m) => m.id !== id);
    if (store.team.length === before) {
      res.status(404).json({ error: 'Không tìm thấy thành viên.' });
      return;
    }
    writeStore(store);
    res.json({ deleted: true });
  });

  // --- Branches Update ---
  app.put('/api/admin/branches/:id', requireAdminAuth, (req, res) => {
    const id = req.params.id;
    const body = req.body as Record<string, unknown>;
    const store = readStore();
    const index = store.branches.findIndex((b) => b.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Không tìm thấy chi nhánh nhà máy.' });
      return;
    }

    const current = store.branches[index];
    const updated = {
      ...current,
      name: asTrimmedString(body.name, 160) || current.name,
      address: asTrimmedString(body.address, 260) || current.address,
      phone: asTrimmedString(body.phone, 40) || current.phone,
      email: asTrimmedString(body.email, 140) || current.email,
      capacity: asTrimmedString(body.capacity, 200) || current.capacity,
    };

    store.branches[index] = updated;
    writeStore(store);
    res.json({ branch: updated });
  });

  // =========================================================================
  // VITE MIDDLEWARE (DEV) OR STATIC DIST SERVING (PROD)
  // =========================================================================

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ojitext Full-Stack Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Ojitext server:', err);
  process.exit(1);
});
