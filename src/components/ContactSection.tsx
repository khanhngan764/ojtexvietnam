import { useEffect, useState, FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { INNOVATIVE_SOLUTIONS } from '../data/ojitextData';
import {
  SOLUTIONS_EN,
  getGoogleMapsUrl,
  localizeBranch,
  localizeProduct,
} from '../data/bilingualData';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import { submitPublicInquiry } from '../services/api';

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  branchId: string;
  productInterest: string;
  monthlyVolume: string;
  boxDimensions: string;
  plyStructure: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
  submit?: string;
}

const VOLUME_OPTIONS_VI = [
  'Dưới 5.000 thùng / tháng',
  '5.000 – 20.000 thùng / tháng',
  '20.000 – 100.000 thùng / tháng',
  'Trên 100.000 thùng / tháng',
];

const VOLUME_OPTIONS_EN = [
  'Under 5,000 cartons / month',
  '5,000 – 20,000 cartons / month',
  '20,000 – 100,000 cartons / month',
  'Over 100,000 cartons / month',
];

const PLY_OPTIONS_VI = [
  'Chưa xác định (Nhờ kỹ sư tư vấn)',
  '3 lớp (Sóng B / C / E)',
  '5 lớp (Sóng AB / CB / EB)',
  '7 lớp cường lực xuất khẩu',
];

const PLY_OPTIONS_EN = [
  'Not decided (Engineering advice requested)',
  '3-Ply (B / C / E Flute)',
  '5-Ply (AB / CB / EB Double-Wall)',
  '7-Ply Heavy-Duty Export',
];

export function ContactSection() {
  const { products, branches } = useSiteData();
  const { language } = useLanguage();
  const isEn = language === 'en';

  const [searchParams] = useSearchParams();
  const productFromQuery = searchParams.get('product') ?? '';

  const volumeOptions = isEn ? VOLUME_OPTIONS_EN : VOLUME_OPTIONS_VI;
  const plyOptions = isEn ? PLY_OPTIONS_EN : PLY_OPTIONS_VI;

  const [form, setForm] = useState<FormState>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    branchId: branches[0]?.id ?? 'bien-hoa',
    productInterest: productFromQuery || products[0]?.name || '',
    monthlyVolume: volumeOptions[1],
    boxDimensions: '',
    plyStructure: plyOptions[0],
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<{
    code: string;
    branchName: string;
  } | null>(null);

  useEffect(() => {
    if (productFromQuery) {
      setForm((prev) => ({
        ...prev,
        productInterest: productFromQuery,
      }));
      setSubmittedRecord(null);
    }
  }, [productFromQuery]);

  const localizedBranches = branches.map((b) => localizeBranch(b, language));
  const activeBranch =
    localizedBranches.find((b) => b.id === form.branchId) ?? localizedBranches[0];

  const localizedProducts = products.map((p) => localizeProduct(p, language));
  const allProductOptions = [
    ...localizedProducts.map((p) => p.name),
    ...INNOVATIVE_SOLUTIONS.map((s) => {
      const title = isEn && SOLUTIONS_EN[s.id] ? SOLUTIONS_EN[s.id].title : s.vietnameseTitle;
      return `${s.englishName} (${title})`;
    }),
  ];

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = isEn
        ? 'Please enter contact person name.'
        : 'Vui lòng nhập họ và tên người liên hệ.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = isEn
        ? 'Please enter a valid work email address.'
        : 'Địa chỉ email chưa đúng định dạng.';
    }

    const cleanPhone = form.phone.replace(/[\s.-]/g, '');
    if (cleanPhone.length < 9 || !/^\+?\d+$/.test(cleanPhone)) {
      nextErrors.phone = isEn
        ? 'Please enter a valid phone number (minimum 9 digits).'
        : 'Vui lòng nhập số điện thoại hợp lệ (tối thiểu 9 chữ số).';
    }

    if (form.message.trim().length < 10) {
      nextErrors.message = isEn
        ? 'Please briefly describe your packaging needs or delivery location.'
        : 'Vui lòng mô tả ngắn nhu cầu bao bì hoặc địa điểm giao hàng.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrors({});
    try {
      const specLines: string[] = [];
      if (form.boxDimensions.trim()) {
        specLines.push(
          `${isEn ? 'Dimensions (L×W×H)' : 'Kích thước (D×R×C)'}: ${form.boxDimensions.trim()}`
        );
      }
      if (form.plyStructure && form.plyStructure !== plyOptions[0]) {
        specLines.push(`${isEn ? 'Board Ply' : 'Kết cấu sóng'}: ${form.plyStructure}`);
      }
      const composedMessage =
        specLines.length > 0
          ? `[${specLines.join(' | ')}]\n${form.message.trim()}`
          : form.message.trim();

      const response = await submitPublicInquiry({
        fullName: form.fullName,
        company: form.company,
        email: form.email,
        phone: form.phone,
        branchId: form.branchId,
        productInterest: form.productInterest,
        monthlyVolume: form.monthlyVolume,
        message: composedMessage,
      });
      setSubmittedRecord({
        code: response.inquiry.code,
        branchName: response.inquiry.branchName,
      });
    } catch (err) {
      setErrors({
        submit:
          err instanceof Error
            ? err.message
            : isEn
              ? 'Unable to submit inquiry right now. Please try again.'
              : 'Không thể gửi yêu cầu lúc này. Vui lòng thử lại.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      fullName: '',
      company: '',
      email: '',
      phone: '',
      boxDimensions: '',
      plyStructure: plyOptions[0],
      message: '',
    }));
  };

  return (
    <section id="lien-he" className="py-12 lg:py-20 bg-[#F4F6FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Side: Branch Selector & Direct Info with Map Link */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="font-display text-base font-bold text-slate-900 mb-3">
                {isEn ? 'Select Regional Servicing Branch' : 'Chọn chi nhánh phụ trách khu vực'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {localizedBranches.map((branch) => {
                  const selected = branch.id === form.branchId;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, branchId: branch.id }))}
                      className={`text-left px-4 py-3 rounded-lg border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] ${
                        selected
                          ? 'border-[#274E91] bg-[#274E91]/5 text-slate-900 ring-1 ring-[#274E91]/20'
                          : 'border-slate-200 hover:border-[#274E91]/40 bg-white text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">{branch.name}</span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{branch.region}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {activeBranch && (
              <div
                key={`${activeBranch.id}-${language}`}
                className="ojx-fade-in bg-white border border-slate-200 rounded-xl p-6 space-y-4"
              >
                <div>
                  <p className="text-xs font-medium text-[#274E91]">{activeBranch.role}</p>
                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 mt-1">
                    {activeBranch.name}
                  </h3>
                </div>

                <div className="space-y-3 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#274E91] mt-0.5 shrink-0" />
                    <span>{activeBranch.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#274E91] shrink-0" />
                    <a
                      href={`tel:${activeBranch.phone.replace(/[^\d+]/g, '')}`}
                      className="font-mono tabular-nums text-slate-900 font-medium hover:text-[#274E91] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
                    >
                      {activeBranch.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#274E91] shrink-0" />
                    <a
                      href={`mailto:${activeBranch.email}`}
                      className="text-slate-900 hover:text-[#274E91] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
                    >
                      {activeBranch.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#274E91] shrink-0" />
                    <span>
                      {isEn ? 'Mon – Sat · 08:00 – 17:00' : 'Thứ 2 – Thứ 7 · 08:00 – 17:00'}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono tabular-nums text-slate-700">
                    {activeBranch.coordinatesLabel}
                  </span>
                  <a
                    href={getGoogleMapsUrl(activeBranch.coordinatesLabel, activeBranch.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#274E91] hover:text-[#1E3D73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
                  >
                    <span>{isEn ? 'Open Google Maps' : 'Chỉ đường Google Maps'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Side: Engineer-Friendly Quote Form connected to Express Backend */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10">
            {submittedRecord ? (
              <div className="py-10 text-center max-w-md mx-auto">
                <div className="w-12 h-12 rounded-xl bg-[#274E91]/10 text-[#274E91] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="font-mono text-xs font-semibold text-[#274E91] tabular-nums mb-1">
                  {isEn ? 'Reference Code:' : 'Mã hồ sơ:'} {submittedRecord.code}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  {isEn
                    ? 'Inquiry registered in management system'
                    : 'Đã lưu yêu cầu vào hệ thống quản trị'}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-2">
                  {isEn ? (
                    <>
                      Thank you <span className="font-semibold text-slate-900">{form.fullName}</span>. Your technical brief has been routed to{' '}
                      <span className="font-semibold text-slate-900">{submittedRecord.branchName}</span>.
                    </>
                  ) : (
                    <>
                      Cảm ơn <span className="font-semibold text-slate-900">{form.fullName}</span>. Hồ sơ của bạn đã được chuyển trực tiếp đến bộ phận kinh doanh tại{' '}
                      <span className="font-semibold text-slate-900">{submittedRecord.branchName}</span>.
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-colors cursor-pointer"
                >
                  {isEn ? 'Submit Another Request' : 'Gửi yêu cầu mới'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-2 border-b border-slate-100">
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {isEn
                      ? 'Technical Quote & CAD Sample Request'
                      : 'Biểu mẫu yêu cầu báo giá & thiết kế mẫu thử'}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {isEn
                      ? 'Inquiries are logged directly to our regional desk for engineering review within 24 hours.'
                      : 'Yêu cầu được lưu trực tiếp trên hệ thống quản trị để chuyên viên phụ trách xử lý trong 24 giờ.'}
                  </p>
                </div>

                {errors.submit && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg border border-rose-200 bg-rose-50 text-xs sm:text-sm text-rose-700"
                  >
                    {errors.submit}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      {isEn ? 'Full Name' : 'Họ và tên'} <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder={isEn ? 'Nguyen Van An' : 'Nguyễn Văn An'}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#274E91] ${
                        errors.fullName ? 'border-rose-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      {isEn ? 'Company Name' : 'Tên doanh nghiệp'}
                    </label>
                    <input
                      id="company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder={isEn ? 'ABC Manufacturing Co., Ltd.' : 'Công ty TNHH Sản Xuất ABC'}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      {isEn ? 'Work Email' : 'Email công việc'} <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="procurement@company.com"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#274E91] ${
                        errors.email ? 'border-rose-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      {isEn ? 'Phone Number' : 'Số điện thoại'} <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="0908 123 456"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#274E91] ${
                        errors.phone ? 'border-rose-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="productInterest" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      {isEn ? 'Product / Solution Interest' : 'Sản phẩm / Giải pháp quan tâm'}
                    </label>
                    <select
                      id="productInterest"
                      value={form.productInterest}
                      onChange={(e) => setForm({ ...form, productInterest: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
                    >
                      {form.productInterest && !allProductOptions.includes(form.productInterest) && (
                        <option value={form.productInterest}>{form.productInterest}</option>
                      )}
                      {allProductOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="monthlyVolume" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      {isEn ? 'Estimated Monthly Volume' : 'Sản lượng dự kiến'}
                    </label>
                    <select
                      id="monthlyVolume"
                      value={form.monthlyVolume}
                      onChange={(e) => setForm({ ...form, monthlyVolume: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
                    >
                      {volumeOptions.map((vol) => (
                        <option key={vol} value={vol}>
                          {vol}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Engineer-Friendly Optional Technical Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
                  <div>
                    <label htmlFor="boxDimensions" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      {isEn ? 'Target Dimensions L × W × H (mm)' : 'Kích thước dự kiến D × R × C (mm)'}
                    </label>
                    <input
                      id="boxDimensions"
                      type="text"
                      value={form.boxDimensions}
                      onChange={(e) => setForm({ ...form, boxDimensions: e.target.value })}
                      placeholder="500 × 350 × 300 mm"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 font-mono placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
                    />
                  </div>

                  <div>
                    <label htmlFor="plyStructure" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      {isEn ? 'Preferred Board Structure' : 'Kết cấu lớp sóng dự kiến'}
                    </label>
                    <select
                      id="plyStructure"
                      value={form.plyStructure}
                      onChange={(e) => setForm({ ...form, plyStructure: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
                    >
                      {plyOptions.map((ply) => (
                        <option key={ply} value={ply}>
                          {ply}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    {isEn
                      ? 'Technical Notes & Delivery Location'
                      : 'Nội dung yêu cầu (yêu cầu chịu lực, in ấn, địa điểm giao hàng)'}{' '}
                    <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={
                      isEn
                        ? 'Example: Require moisture-resistant 5-ply export cartons with 2-color Flexo print delivered to VSIP II-A...'
                        : 'Ví dụ: Cần tư vấn thùng carton 5 lớp chịu ẩm đường biển, in Flexo 2 màu, giao tại KCN VSIP II-A...'
                    }
                    className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#274E91] ${
                      errors.message ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    {isEn ? 'Routed to: ' : 'Hồ sơ sẽ được chuyển tới: '}
                    <span className="font-semibold text-slate-700">{activeBranch?.name}</span>
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] disabled:opacity-60 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#274E91]"
                  >
                    {isSubmitting
                      ? isEn
                        ? 'Submitting...'
                        : 'Đang gửi hồ sơ...'
                      : isEn
                        ? 'Submit Quote Request'
                        : 'Gửi yêu cầu báo giá'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
