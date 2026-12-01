import { FormEvent, useState } from 'react';
import { X } from 'lucide-react';
import type {
  FacilityBranch,
  NewsArticle,
  ProductItem,
  TeamMember,
} from '../../data/ojitextData';

interface ProductModalProps {
  initial?: ProductItem | null;
  onClose: () => void;
  onSave: (payload: Omit<ProductItem, 'id'>, existingId?: string) => Promise<void>;
}

export function ProductEditorModal({ initial, onClose, onSave }: ProductModalProps) {
  const [name, setName] = useState(initial?.name ?? '');
  const [category, setCategory] = useState<ProductItem['category']>(
    initial?.category ?? 'Thùng Carton RSC & Wrap Around'
  );
  const [fluteGroup, setFluteGroup] = useState<ProductItem['fluteGroup']>(
    initial?.fluteGroup ?? 'Sóng B / C / CB'
  );
  const [summary, setSummary] = useState(initial?.summary ?? '');
  const [specs, setSpecs] = useState(initial?.specs ?? '');
  const [image, setImage] = useState(initial?.image ?? '');
  const [fluteStructure, setFluteStructure] = useState(
    initial?.technicalDetails.fluteStructure ?? ''
  );
  const [gsmRange, setGsmRange] = useState(initial?.technicalDetails.gsmRange ?? '');
  const [compression, setCompression] = useState(initial?.technicalDetails.compression ?? '');
  const [applications, setApplications] = useState(
    initial?.technicalDetails.applications ?? ''
  );
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !summary.trim()) {
      setError('Vui lòng nhập tên sản phẩm và mô tả tóm tắt.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSave(
        {
          name: name.trim(),
          category,
          fluteGroup,
          summary: summary.trim(),
          specs: specs.trim() || `${fluteGroup} · Tiêu chuẩn Ojitex`,
          image: image.trim() || undefined,
          svgDiagramType: image.trim() ? undefined : initial?.svgDiagramType ?? 'flute',
          technicalDetails: {
            fluteStructure: fluteStructure.trim() || fluteGroup,
            gsmRange: gsmRange.trim() || '125 gsm – 250 gsm',
            compression: compression.trim() || 'Kiểm định lực nén JIS/ASTM',
            printing: initial?.technicalDetails.printing ?? 'In Flexo mực gốc nước',
            applications: applications.trim() || 'Công nghiệp & Xuất khẩu',
            certifications:
              initial?.technicalDetails.certifications ?? 'ISO 9001 · ISO 14001 · SMETA',
          },
        },
        initial?.id
      );
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể lưu sản phẩm.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h3 className="font-display text-lg font-bold text-slate-900">
            {initial ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm bao bì mới'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="p-3 rounded-lg border border-rose-200 bg-rose-50 text-xs text-rose-700">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Tên sản phẩm *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              placeholder="Ví dụ: Thùng Carton 5 Lớp Xuất Khẩu"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Danh mục
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductItem['category'])}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              >
                <option value="Thùng Carton RSC & Wrap Around">Thùng Carton RSC &amp; Wrap Around</option>
                <option value="Tấm Sóng Kỹ Thuật">Tấm Sóng Kỹ Thuật</option>
                <option value="Bao Bì Trưng Bày & Sáng Tạo">Bao Bì Trưng Bày &amp; Sáng Tạo</option>
                <option value="Giải Pháp Xanh Bền Vững">Giải Pháp Xanh Bền Vững</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nhóm sóng
              </label>
              <select
                value={fluteGroup}
                onChange={(e) => setFluteGroup(e.target.value as ProductItem['fluteGroup'])}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              >
                <option value="Sóng B / C / CB">Sóng B / C / CB</option>
                <option value="Sóng A / AA / AB">Sóng A / AA / AB</option>
                <option value="Sóng E / EB">Sóng E / EB</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Mô tả ngắn *
            </label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Thông số nổi bật (1 dòng)
              </label>
              <input
                type="text"
                value={specs}
                onChange={(e) => setSpecs(e.target.value)}
                placeholder="Sóng BC · In Flexo 5 màu"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Định lượng giấy (GSM)
              </label>
              <input
                type="text"
                value={gsmRange}
                onChange={(e) => setGsmRange(e.target.value)}
                placeholder="125 gsm – 250 gsm"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Cấu trúc sóng chi tiết
              </label>
              <input
                type="text"
                value={fluteStructure}
                onChange={(e) => setFluteStructure(e.target.value)}
                placeholder="5 lớp sóng BC chịu lực"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Ngành ứng dụng
              </label>
              <input
                type="text"
                value={applications}
                onChange={(e) => setApplications(e.target.value)}
                placeholder="Thực phẩm, điện tử, may mặc"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Độ bền cơ học
            </label>
            <input
              type="text"
              value={compression}
              onChange={(e) => setCompression(e.target.value)}
              placeholder="Kiểm định lực nén JIS / ASTM"
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Đường dẫn ảnh (tùy chọn, để trống để dùng sơ đồ kỹ thuật)
            </label>
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="/src/assets/images/product_rsc_flexo_verified_1796033396862.jpg"
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-[#274E91]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg bg-white cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] disabled:opacity-60 rounded-lg cursor-pointer"
            >
              {saving ? 'Đang lưu...' : initial ? 'Lưu thay đổi' : 'Tạo sản phẩm'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface NewsModalProps {
  initial?: NewsArticle | null;
  onClose: () => void;
  onSave: (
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
  ) => Promise<void>;
}

export function NewsEditorModal({ initial, onClose, onSave }: NewsModalProps) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [category, setCategory] = useState<NewsArticle['category']>(
    initial?.category ?? 'Sự kiện & Triển lãm'
  );
  const [date, setDate] = useState(
    initial?.date ?? new Date().toLocaleDateString('vi-VN')
  );
  const [readTime, setReadTime] = useState(initial?.readTime ?? '3 phút đọc');
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? '');
  const [image, setImage] = useState(initial?.image ?? '');
  const [contentText, setContentText] = useState(initial?.content.join('\n\n') ?? '');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !excerpt.trim() || !contentText.trim()) {
      setError('Vui lòng nhập đầy đủ tiêu đề, tóm tắt và nội dung bài viết.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSave(
        {
          title: title.trim(),
          category,
          date: date.trim(),
          readTime: readTime.trim(),
          excerpt: excerpt.trim(),
          image: image.trim() || undefined,
          contentText: contentText.trim(),
        },
        initial?.id
      );
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể lưu bài viết.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h3 className="font-display text-lg font-bold text-slate-900">
            {initial ? 'Chỉnh sửa bài viết' : 'Đăng tin tức / sự kiện mới'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="p-3 rounded-lg border border-rose-200 bg-rose-50 text-xs text-rose-700">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Tiêu đề bài viết *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Chuyên mục
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as NewsArticle['category'])}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              >
                <option value="Sự kiện & Triển lãm">Sự kiện &amp; Triển lãm</option>
                <option value="Phát triển bền vững">Phát triển bền vững</option>
                <option value="Văn hóa doanh nghiệp">Văn hóa doanh nghiệp</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Ngày đăng
              </label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 font-mono focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Thời lượng đọc
              </label>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Tóm tắt ngắn *
            </label>
            <textarea
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Nội dung chi tiết (mỗi đoạn cách nhau bởi phím Enter) *
            </label>
            <textarea
              rows={5}
              value={contentText}
              onChange={(e) => setContentText(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Ảnh bìa (tùy chọn)
            </label>
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="/src/assets/images/news_green_sustainability_1796010687933.jpg"
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-[#274E91]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg bg-white cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] disabled:opacity-60 rounded-lg cursor-pointer"
            >
              {saving ? 'Đang lưu...' : initial ? 'Cập nhật bài viết' : 'Xuất bản bài viết'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface BranchModalProps {
  branch: FacilityBranch;
  onClose: () => void;
  onSave: (id: string, payload: Partial<FacilityBranch>) => Promise<void>;
}

export function BranchEditorModal({ branch, onClose, onSave }: BranchModalProps) {
  const [name, setName] = useState(branch.name);
  const [address, setAddress] = useState(branch.address);
  const [phone, setPhone] = useState(branch.phone);
  const [email, setEmail] = useState(branch.email);
  const [capacity, setCapacity] = useState(branch.capacity);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(branch.id, { name, address, phone, email, capacity });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Cập nhật thông tin chi nhánh
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Tên chi nhánh</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Địa chỉ</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Số điện thoại</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 font-mono focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Năng lực phụ trách</label>
            <input
              type="text"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg bg-white cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] disabled:opacity-60 rounded-lg cursor-pointer"
            >
              {saving ? 'Đang lưu...' : 'Lưu thông tin'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface TeamMemberModalProps {
  onClose: () => void;
  onSave: (payload: Omit<TeamMember, 'id' | 'initials'> & { initials?: string }) => Promise<void>;
}

export function TeamMemberEditorModal({ onClose, onSave }: TeamMemberModalProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [department, setDepartment] = useState('');
  const [experience, setExperience] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !role.trim() || !department.trim() || !bio.trim()) {
      setError('Vui lòng nhập đầy đủ họ tên, chức danh, phòng ban và giới thiệu.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSave({
        name: name.trim(),
        role: role.trim(),
        department: department.trim(),
        experience: experience.trim() || 'Chuyên gia bao bì Ojitex Việt Nam',
        bio: bio.trim(),
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể thêm thành viên.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Thêm thành viên ban lãnh đạo
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg border border-rose-200 bg-rose-50 text-xs text-rose-700">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Họ và tên *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ví dụ: Nguyễn Minh Tuấn"
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Chức vụ *
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Trưởng phòng R&D"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Phòng ban / Chi nhánh *
              </label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="Nhà máy Long Thành"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Kinh nghiệm / Chứng nhận
            </label>
            <input
              type="text"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="12+ năm thiết kế kết cấu sóng công nghiệp"
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Mô tả chuyên môn *
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Phụ trách tối ưu hóa kết cấu thùng RSC, giảm vật liệu và kiểm định độ bền."
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg bg-white cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] disabled:opacity-60 rounded-lg cursor-pointer"
            >
              {saving ? 'Đang lưu...' : 'Thêm thành viên'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
