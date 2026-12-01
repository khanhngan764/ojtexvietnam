import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  ExternalLink,
  FileText,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSiteData } from '../context/SiteDataContext';
import { AdminAuthView } from '../components/admin/AdminAuthView';
import {
  BranchEditorModal,
  NewsEditorModal,
  ProductEditorModal,
  TeamMemberEditorModal,
} from '../components/admin/AdminModals';
import {
  createNewsArticle,
  createProduct,
  createTeamMember,
  deleteInquiry,
  deleteNewsArticle,
  deleteProduct,
  deleteTeamMember,
  fetchAdminDashboard,
  updateFacilityBranch,
  updateInquiryStatus,
  updateNewsArticle,
  updateProduct,
  type AdminDashboardResponse,
  type InquiryRecord,
  type InquiryStatus,
} from '../services/api';
import type { FacilityBranch, NewsArticle, ProductItem } from '../data/ojitextData';

type AdminTab = 'overview' | 'inquiries' | 'products' | 'news' | 'organization';

const TAB_LABELS: Record<AdminTab, string> = {
  overview: 'Tổng quan',
  inquiries: 'Yêu cầu báo giá',
  products: 'Quản lý Sản phẩm',
  news: 'Quản lý Tin tức',
  organization: 'Thành viên & Nhà máy',
};

const INQUIRY_STATUS_OPTIONS: InquiryStatus[] = [
  'Mới tiếp nhận',
  'Đang tư vấn',
  'Đã báo giá',
];

function getStatusBadgeClass(status: InquiryStatus): string {
  if (status === 'Đã báo giá') {
    return 'bg-blue-50 text-[#274E91] border-blue-200';
  }
  if (status === 'Đang tư vấn') {
    return 'bg-amber-50 text-amber-800 border-amber-200';
  }
  return 'bg-sky-50 text-sky-800 border-sky-200';
}

function formatIsoDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function AdminPage() {
  const { token, isAuthenticated, logout } = useAuth();
  const { refreshSiteData } = useSiteData();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [dashboard, setDashboard] = useState<AdminDashboardResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [inquiryFilter, setInquiryFilter] = useState<'Tất cả' | InquiryStatus>('Tất cả');
  const [expandedInquiryId, setExpandedInquiryId] = useState<string | null>(null);
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);

  // Modals
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);

  const [newsModalOpen, setNewsModalOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsArticle | null>(null);

  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<FacilityBranch | null>(null);

  const loadDashboard = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAdminDashboard(token);
      setDashboard(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Không thể tải dữ liệu quản trị.';
      setError(msg);
      if (msg.toLowerCase().includes('hết hạn') || msg.toLowerCase().includes('đăng nhập')) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  }, [token, logout]);

  useEffect(() => {
    if (isAuthenticated && token) {
      void loadDashboard();
    }
  }, [isAuthenticated, token, loadDashboard]);

  const notify = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => {
      setActionNotice((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  const syncAfterMutation = async (message: string) => {
    await Promise.all([loadDashboard(), refreshSiteData()]);
    notify(message);
  };

  const filteredInquiries = useMemo(() => {
    const list = dashboard?.inquiries ?? [];
    const q = searchQuery.trim().toLowerCase();
    return list.filter((item) => {
      const matchStatus = inquiryFilter === 'Tất cả' || item.status === inquiryFilter;
      const matchQuery =
        !q ||
        item.code.toLowerCase().includes(q) ||
        item.fullName.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.productInterest.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [dashboard?.inquiries, searchQuery, inquiryFilter]);

  const filteredProducts = useMemo(() => {
    const list = dashboard?.products ?? [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fluteGroup.toLowerCase().includes(q)
    );
  }, [dashboard?.products, searchQuery]);

  const filteredNews = useMemo(() => {
    const list = dashboard?.news ?? [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q)
    );
  }, [dashboard?.news, searchQuery]);

  if (!isAuthenticated || !token) {
    return <AdminAuthView />;
  }

  // --- Handlers ---
  const handleInquiryStatusChange = async (id: string, status: InquiryStatus) => {
    try {
      await updateInquiryStatus(token, id, status);
      await loadDashboard();
      notify(`Đã cập nhật trạng thái báo giá sang "${status}".`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể cập nhật trạng thái.');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    const key = `inq:${id}`;
    if (confirmDeleteKey !== key) {
      setConfirmDeleteKey(key);
      return;
    }
    setConfirmDeleteKey(null);
    try {
      await deleteInquiry(token, id);
      await loadDashboard();
      notify('Đã xóa hồ sơ yêu cầu báo giá.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể xóa yêu cầu.');
    }
  };

  const handleSaveProduct = async (
    payload: Omit<ProductItem, 'id'>,
    existingId?: string
  ) => {
    if (existingId) {
      await updateProduct(token, existingId, payload);
      await syncAfterMutation('Đã cập nhật thông số sản phẩm.');
    } else {
      await createProduct(token, payload);
      await syncAfterMutation('Đã thêm sản phẩm bao bì mới.');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const key = `prod:${id}`;
    if (confirmDeleteKey !== key) {
      setConfirmDeleteKey(key);
      return;
    }
    setConfirmDeleteKey(null);
    try {
      await deleteProduct(token, id);
      await syncAfterMutation('Đã xóa sản phẩm khỏi danh mục.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể xóa sản phẩm.');
    }
  };

  const handleSaveNews = async (
    payload: {
      title: string;
      category: NewsArticle['category'];
      date: string;
      readTime: string;
      excerpt: string;
      image?: string;
      contentText: string;
    },
    existingId?: string
  ) => {
    if (existingId) {
      await updateNewsArticle(token, existingId, payload);
      await syncAfterMutation('Đã cập nhật bài viết tin tức.');
    } else {
      await createNewsArticle(token, payload);
      await syncAfterMutation('Đã xuất bản bài viết mới.');
    }
  };

  const handleDeleteNews = async (id: string) => {
    const key = `news:${id}`;
    if (confirmDeleteKey !== key) {
      setConfirmDeleteKey(key);
      return;
    }
    setConfirmDeleteKey(null);
    try {
      await deleteNewsArticle(token, id);
      await syncAfterMutation('Đã xóa bài viết tin tức.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể xóa bài viết.');
    }
  };

  const handleCreateTeamMember = async (payload: {
    name: string;
    role: string;
    department: string;
    experience: string;
    bio: string;
    initials?: string;
  }) => {
    await createTeamMember(token, payload);
    await syncAfterMutation('Đã thêm thành viên ban lãnh đạo mới.');
  };

  const handleDeleteTeamMember = async (id: string) => {
    const key = `team:${id}`;
    if (confirmDeleteKey !== key) {
      setConfirmDeleteKey(key);
      return;
    }
    setConfirmDeleteKey(null);
    try {
      await deleteTeamMember(token, id);
      await syncAfterMutation('Đã xóa thành viên khỏi danh sách.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể xóa thành viên.');
    }
  };

  const handleSaveBranch = async (id: string, payload: Partial<FacilityBranch>) => {
    await updateFacilityBranch(token, id, payload);
    await syncAfterMutation('Đã cập nhật thông tin chi nhánh nhà máy.');
  };

  const switchTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setSearchQuery('');
    setConfirmDeleteKey(null);
    setMobileMenuOpen(false);
  };

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
    {
      id: 'inquiries',
      label: 'Yêu cầu báo giá',
      icon: Inbox,
      badge: dashboard?.stats.newInquiries,
    },
    { id: 'products', label: 'Sản phẩm', icon: Package },
    { id: 'news', label: 'Tin tức & Sự kiện', icon: FileText },
    { id: 'organization', label: 'Thành viên & Nhà máy', icon: Users },
  ];

  const renderPrimaryAction = () => {
    if (activeTab === 'products') {
      return (
        <button
          type="button"
          onClick={() => {
            setEditingProduct(null);
            setProductModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm sản phẩm</span>
        </button>
      );
    }
    if (activeTab === 'news') {
      return (
        <button
          type="button"
          onClick={() => {
            setEditingNews(null);
            setNewsModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Đăng bài viết</span>
        </button>
      );
    }
    if (activeTab === 'organization') {
      return (
        <button
          type="button"
          onClick={() => setTeamModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm thành viên</span>
        </button>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-white border-r border-slate-200 flex-col justify-between">
        <div>
          <div className="h-16 px-5 border-b border-slate-200 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0F172A] text-white flex items-center justify-center font-display font-bold text-sm shrink-0">
              OJ
            </div>
            <div className="min-w-0">
              <div className="font-display text-sm font-bold text-slate-900 truncate">
                Ojitex CMS
              </div>
              <div className="text-[11px] text-slate-500 truncate">
                Quản trị Backend API
              </div>
            </div>
          </div>

          <nav className="p-3 space-y-1" aria-label="Điều hướng quản trị">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#274E91]/10 text-[#274E91] font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-sky-100 text-sky-800 tabular-nums shrink-0">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-slate-200 space-y-1">
          <Link
            to="/"
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            <span>Xem trang công khai</span>
          </Link>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Đăng xuất phiên</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-64 bg-white h-full border-r border-slate-200 flex flex-col justify-between">
            <div>
              <div className="h-16 px-4 border-b border-slate-200 flex items-center justify-between">
                <span className="font-display text-sm font-bold text-slate-900">
                  Ojitex CMS
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                  aria-label="Đóng menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="p-3 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => switchTab(item.id)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                        isActive
                          ? 'bg-[#274E91]/10 text-[#274E91] font-semibold'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </span>
                      {typeof item.badge === 'number' && item.badge > 0 && (
                        <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-sky-100 text-sky-800 tabular-nums">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className="p-3 border-t border-slate-200 space-y-1">
              <Link
                to="/"
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Xem trang công khai</span>
              </Link>
              <button
                type="button"
                onClick={logout}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-rose-700 hover:bg-rose-50 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Đăng xuất phiên</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
              aria-label="Mở menu quản trị"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
              <span className="text-slate-500 hidden sm:inline whitespace-nowrap">
                Quản trị Ojitex
              </span>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <h1 className="font-display font-bold text-slate-900 truncate">
                {TAB_LABELS[activeTab]}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => void loadDashboard()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Làm mới</span>
            </button>
            {renderPrimaryAction()}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-xs sm:text-sm text-rose-800 flex items-center justify-between gap-4"
            >
              <span>{error}</span>
              <button
                type="button"
                onClick={() => setError(null)}
                className="text-rose-700 hover:text-rose-900 font-semibold text-xs whitespace-nowrap cursor-pointer"
              >
                Đóng
              </button>
            </div>
          )}

          {actionNotice && (
            <div
              role="status"
              className="p-3.5 rounded-xl border border-blue-200 bg-blue-50 text-xs sm:text-sm text-[#274E91] font-medium"
            >
              {actionNotice}
            </div>
          )}

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="text-xs font-medium text-slate-500">Yêu cầu mới tiếp nhận</div>
                  <div className="font-mono text-2xl font-bold text-[#274E91] mt-1.5 tabular-nums">
                    {dashboard?.stats.newInquiries ?? 0}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    Tổng cộng {dashboard?.stats.totalInquiries ?? 0} hồ sơ
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="text-xs font-medium text-slate-500">Sản phẩm công bố</div>
                  <div className="font-mono text-2xl font-bold text-slate-900 mt-1.5 tabular-nums">
                    {dashboard?.stats.productsCount ?? 0}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Đồng bộ với /san-pham</div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="text-xs font-medium text-slate-500">Bài viết tin tức</div>
                  <div className="font-mono text-2xl font-bold text-slate-900 mt-1.5 tabular-nums">
                    {dashboard?.stats.newsCount ?? 0}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Đồng bộ với /tin-tuc</div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="text-xs font-medium text-slate-500">Nhân sự &amp; Nhà máy</div>
                  <div className="font-mono text-2xl font-bold text-slate-900 mt-1.5 tabular-nums">
                    {dashboard?.stats.teamCount ?? 0} / {dashboard?.stats.branchesCount ?? 0}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Chuyên gia / Chi nhánh</div>
                </div>
              </div>

              <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-base font-bold text-slate-900">
                      Yêu cầu báo giá gần đây
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Hồ sơ gửi từ biểu mẫu liên hệ công khai được lưu trữ trực tiếp tại Backend.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => switchTab('inquiries')}
                    className="text-xs font-semibold text-[#274E91] hover:text-[#1E3D73] whitespace-nowrap cursor-pointer"
                  >
                    Xem tất cả →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        <th className="py-2.5 px-4">Mã hồ sơ</th>
                        <th className="py-2.5 px-4">Doanh nghiệp</th>
                        <th className="py-2.5 px-4">Sản phẩm quan tâm</th>
                        <th className="py-2.5 px-4">Nhà máy tiếp nhận</th>
                        <th className="py-2.5 px-4">Trạng thái</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {(dashboard?.inquiries ?? []).slice(0, 5).map((inq) => (
                        <tr key={inq.id} className="hover:bg-slate-50/80">
                          <td className="py-2.5 px-4 font-mono text-xs font-semibold text-slate-800 whitespace-nowrap tabular-nums">
                            {inq.code}
                          </td>
                          <td className="py-2.5 px-4">
                            <div className="font-medium text-slate-900">{inq.company}</div>
                            <div className="text-xs text-slate-500">{inq.fullName}</div>
                          </td>
                          <td className="py-2.5 px-4 text-xs text-slate-700">
                            {inq.productInterest}
                          </td>
                          <td className="py-2.5 px-4 text-xs text-slate-600">
                            {inq.branchName}
                          </td>
                          <td className="py-2.5 px-4 whitespace-nowrap">
                            <span
                              className={`inline-block px-2 py-0.5 text-xs font-medium rounded border ${getStatusBadgeClass(inq.status)}`}
                            >
                              {inq.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {(dashboard?.inquiries ?? []).length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-sm text-slate-500">
                            Chưa có yêu cầu báo giá nào.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* INQUIRIES TAB */}
          {activeTab === 'inquiries' && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm theo mã hồ sơ, công ty, người liên hệ..."
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {(['Tất cả', ...INQUIRY_STATUS_OPTIONS] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setInquiryFilter(status)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        inquiryFilter === status
                          ? 'bg-[#0F172A] text-white border-[#0F172A]'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        <th className="py-2.5 px-4">Mã / Ngày</th>
                        <th className="py-2.5 px-4">Khách hàng</th>
                        <th className="py-2.5 px-4">Nhu cầu &amp; Nhà máy</th>
                        <th className="py-2.5 px-4">Trạng thái xử lý</th>
                        <th className="py-2.5 px-4 text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredInquiries.map((inq: InquiryRecord) => {
                        const isExpanded = expandedInquiryId === inq.id;
                        const deleteKey = `inq:${inq.id}`;
                        return (
                          <tr key={inq.id} className="hover:bg-slate-50/70 align-top">
                            <td className="py-3 px-4 whitespace-nowrap">
                              <div className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                                {inq.code}
                              </div>
                              <div className="font-mono text-[11px] text-slate-500 tabular-nums mt-0.5">
                                {formatIsoDate(inq.createdAt)}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-semibold text-slate-900">{inq.company}</div>
                              <div className="text-xs text-slate-600 mt-0.5">
                                {inq.fullName} · <span className="font-mono">{inq.phone}</span>
                              </div>
                              <div className="text-xs text-slate-500">{inq.email}</div>
                              {isExpanded && (
                                <div className="mt-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed max-w-md">
                                  <div className="font-semibold text-slate-900 mb-1">
                                    Nội dung yêu cầu chi tiết:
                                  </div>
                                  {inq.message}
                                </div>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              <div className="text-xs font-semibold text-slate-800">
                                {inq.productInterest}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                Sản lượng: {inq.monthlyVolume}
                              </div>
                              <div className="text-xs text-[#274E91] mt-0.5">{inq.branchName}</div>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <select
                                aria-label={`Trạng thái hồ sơ ${inq.code}`}
                                value={inq.status}
                                onChange={(e) =>
                                  void handleInquiryStatusChange(
                                    inq.id,
                                    e.target.value as InquiryStatus
                                  )
                                }
                                className={`text-xs font-medium px-2.5 py-1.5 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#274E91] cursor-pointer ${getStatusBadgeClass(inq.status)}`}
                              >
                                {INQUIRY_STATUS_OPTIONS.map((opt) => (
                                  <option key={opt} value={opt} className="bg-white text-slate-900">
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedInquiryId(isExpanded ? null : inq.id)
                                  }
                                  className="px-2.5 py-1 text-xs font-medium text-slate-700 border border-slate-200 rounded-md hover:bg-slate-100 cursor-pointer"
                                >
                                  {isExpanded ? 'Thu gọn' : 'Chi tiết'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteInquiry(inq.id)}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border cursor-pointer ${
                                    confirmDeleteKey === deleteKey
                                      ? 'bg-rose-600 text-white border-rose-600'
                                      : 'text-rose-700 border-rose-200 hover:bg-rose-50'
                                  }`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>
                                    {confirmDeleteKey === deleteKey ? 'Xác nhận xóa' : 'Xóa'}
                                  </span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      {filteredInquiries.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-10 text-center text-sm text-slate-500">
                            Không có hồ sơ báo giá nào khớp với bộ lọc hiện tại.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS TAB */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm tên sản phẩm, danh mục, nhóm sóng..."
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
                  />
                </div>
                <span className="text-xs text-slate-500 font-mono tabular-nums">
                  Hiển thị {filteredProducts.length} / {dashboard?.products.length ?? 0} sản phẩm
                </span>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        <th className="py-2.5 px-4">Sản phẩm</th>
                        <th className="py-2.5 px-4">Danh mục</th>
                        <th className="py-2.5 px-4">Nhóm sóng &amp; Định lượng</th>
                        <th className="py-2.5 px-4 text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredProducts.map((product) => {
                        const deleteKey = `prod:${product.id}`;
                        return (
                          <tr key={product.id} className="hover:bg-slate-50/70">
                            <td className="py-3 px-4">
                              <div className="font-semibold text-slate-900">{product.name}</div>
                              <div className="text-xs text-slate-500 line-clamp-1 max-w-md mt-0.5">
                                {product.summary}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-xs text-slate-700 whitespace-nowrap">
                              {product.category}
                            </td>
                            <td className="py-3 px-4">
                              <div className="text-xs font-medium text-slate-800">
                                {product.fluteGroup}
                              </div>
                              <div className="font-mono text-[11px] text-slate-500 mt-0.5">
                                {product.technicalDetails.gsmRange}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingProduct(product);
                                    setProductModalOpen(true);
                                  }}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 border border-slate-200 rounded-md hover:bg-slate-100 cursor-pointer"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                  <span>Sửa</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteProduct(product.id)}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border cursor-pointer ${
                                    confirmDeleteKey === deleteKey
                                      ? 'bg-rose-600 text-white border-rose-600'
                                      : 'text-rose-700 border-rose-200 hover:bg-rose-50'
                                  }`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>
                                    {confirmDeleteKey === deleteKey ? 'Xác nhận' : 'Xóa'}
                                  </span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      {filteredProducts.length === 0 && (
                        <tr>
                          <td colSpan={4} className="py-10 text-center text-sm text-slate-500">
                            Không tìm thấy sản phẩm phù hợp.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* NEWS TAB */}
          {activeTab === 'news' && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm tiêu đề hoặc chuyên mục bài viết..."
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
                  />
                </div>
                <span className="text-xs text-slate-500 font-mono tabular-nums">
                  Tổng {filteredNews.length} bài viết
                </span>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        <th className="py-2.5 px-4">Tiêu đề bài viết</th>
                        <th className="py-2.5 px-4">Chuyên mục</th>
                        <th className="py-2.5 px-4">Ngày đăng</th>
                        <th className="py-2.5 px-4 text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredNews.map((article) => {
                        const deleteKey = `news:${article.id}`;
                        return (
                          <tr key={article.id} className="hover:bg-slate-50/70">
                            <td className="py-3 px-4">
                              <div className="font-semibold text-slate-900">{article.title}</div>
                              <div className="text-xs text-slate-500 line-clamp-1 max-w-lg mt-0.5">
                                {article.excerpt}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-xs font-medium text-[#274E91] whitespace-nowrap">
                              {article.category}
                            </td>
                            <td className="py-3 px-4 font-mono text-xs text-slate-600 whitespace-nowrap tabular-nums">
                              {article.date}
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingNews(article);
                                    setNewsModalOpen(true);
                                  }}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 border border-slate-200 rounded-md hover:bg-slate-100 cursor-pointer"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                  <span>Sửa</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteNews(article.id)}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border cursor-pointer ${
                                    confirmDeleteKey === deleteKey
                                      ? 'bg-rose-600 text-white border-rose-600'
                                      : 'text-rose-700 border-rose-200 hover:bg-rose-50'
                                  }`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>
                                    {confirmDeleteKey === deleteKey ? 'Xác nhận' : 'Xóa'}
                                  </span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      {filteredNews.length === 0 && (
                        <tr>
                          <td colSpan={4} className="py-10 text-center text-sm text-slate-500">
                            Chưa có bài viết tin tức nào phù hợp.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ORGANIZATION TAB (TEAM & BRANCHES) */}
          {activeTab === 'organization' && (
            <div className="space-y-8">
              {/* Team Section */}
              <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-base font-bold text-slate-900">
                      Ban lãnh đạo &amp; Đội ngũ chuyên gia
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Hiển thị công khai tại trang Thành viên (/thanh-vien).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTeamModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Thêm nhân sự</span>
                  </button>
                </div>

                <div className="divide-y divide-slate-100">
                  {(dashboard?.team ?? []).map((member) => {
                    const deleteKey = `team:${member.id}`;
                    return (
                      <div
                        key={member.id}
                        className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <div className="w-10 h-10 rounded-lg bg-[#0F172A] text-white flex items-center justify-center font-display text-xs font-bold shrink-0">
                            {member.initials}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-slate-900">{member.name}</div>
                            <div className="text-xs font-medium text-[#274E91]">
                              {member.role} · {member.department}
                            </div>
                            <div className="text-xs text-slate-500 mt-1">{member.bio}</div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => void handleDeleteTeamMember(member.id)}
                          className={`self-start sm:self-center inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md border shrink-0 cursor-pointer ${
                            confirmDeleteKey === deleteKey
                              ? 'bg-rose-600 text-white border-rose-600'
                              : 'text-rose-700 border-rose-200 hover:bg-rose-50'
                          }`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{confirmDeleteKey === deleteKey ? 'Xác nhận xóa' : 'Xóa'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Facility Branches Section */}
              <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200">
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Hệ thống 4 nhà máy &amp; chi nhánh Ojitex Việt Nam
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Cập nhật địa chỉ, hotline và năng lực sản xuất hiển thị trên trang Liên hệ &amp; Thành viên.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-slate-200">
                  {(dashboard?.branches ?? []).map((branch) => (
                    <div key={branch.id} className="bg-white p-5 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-[#274E91] shrink-0" />
                            <h3 className="font-display text-sm font-bold text-slate-900">
                              {branch.name}
                            </h3>
                          </div>
                          <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                            {branch.region}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                          {branch.address}
                        </p>
                        <div className="mt-2.5 text-xs text-slate-600 space-y-1">
                          <div>
                            Hotline: <span className="font-mono font-medium">{branch.phone}</span>
                          </div>
                          <div>Email: {branch.email}</div>
                          <div>Năng lực: {branch.capacity}</div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setEditingBranch(branch)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Chỉnh sửa chi nhánh</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      {productModalOpen && (
        <ProductEditorModal
          initial={editingProduct}
          onClose={() => {
            setProductModalOpen(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveProduct}
        />
      )}

      {newsModalOpen && (
        <NewsEditorModal
          initial={editingNews}
          onClose={() => {
            setNewsModalOpen(false);
            setEditingNews(null);
          }}
          onSave={handleSaveNews}
        />
      )}

      {teamModalOpen && (
        <TeamMemberEditorModal
          onClose={() => setTeamModalOpen(false)}
          onSave={handleCreateTeamMember}
        />
      )}

      {editingBranch && (
        <BranchEditorModal
          branch={editingBranch}
          onClose={() => setEditingBranch(null)}
          onSave={handleSaveBranch}
        />
      )}
    </div>
  );
}
