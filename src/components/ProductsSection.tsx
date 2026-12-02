import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { type ProductItem } from '../data/ojitextData';
import {
  FLUTE_COMPARISON_ROWS,
  FLUTE_GROUP_EN,
  PRODUCT_CATEGORY_EN,
  localizeProduct,
} from '../data/bilingualData';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { ProductDiagramSvg } from './ProductDiagramSvg';

const CATEGORIES: Array<'Tất cả' | ProductItem['category']> = [
  'Tất cả',
  'Thùng Carton RSC & Wrap Around',
  'Tấm Sóng Kỹ Thuật',
  'Bao Bì Trưng Bày & Sáng Tạo',
  'Giải Pháp Xanh Bền Vững',
];

const FLUTE_GROUPS: Array<'Tất cả loại sóng' | ProductItem['fluteGroup']> = [
  'Tất cả loại sóng',
  'Sóng A / AA / AB',
  'Sóng B / C / CB',
  'Sóng E / EB',
];

export function ProductsSection() {
  const { products } = useSiteData();
  const { language } = useLanguage();
  const isEn = language === 'en';

  const [selectedCategory, setSelectedCategory] = useState<'Tất cả' | ProductItem['category']>('Tất cả');
  const [selectedFlute, setSelectedFlute] = useState<'Tất cả loại sóng' | ProductItem['fluteGroup']>(
    'Tất cả loại sóng'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!activeProduct) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProduct(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProduct]);

  const localizedProducts = products.map((p) => localizeProduct(p, language));
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = localizedProducts.filter((item) => {
    const matchCategory = selectedCategory === 'Tất cả' || item.category === selectedCategory;
    const matchFlute = selectedFlute === 'Tất cả loại sóng' || item.fluteGroup === selectedFlute;
    const matchSearch =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.summary.toLowerCase().includes(normalizedQuery) ||
      item.technicalDetails.applications.toLowerCase().includes(normalizedQuery);
    return matchCategory && matchFlute && matchSearch;
  });

  return (
    <section id="san-pham" className="py-12 lg:py-20 bg-[#F4F6FA] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter Toolbar */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 mb-10 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="group"
              aria-label={isEn ? 'Filter product category' : 'Lọc danh mục sản phẩm'}
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-xl"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                const label =
                  category === 'Tất cả'
                    ? isEn
                      ? 'All'
                      : 'Tất cả'
                    : isEn
                      ? PRODUCT_CATEGORY_EN[category]
                      : category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEn ? 'Search product or industry...' : 'Tìm sản phẩm hoặc ngành...'}
                aria-label={isEn ? 'Search products' : 'Tìm kiếm sản phẩm'}
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-300 bg-slate-50/70 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#274E91] focus:bg-white"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 mr-1">
                {isEn ? 'Flute grade:' : 'Chủng loại sóng:'}
              </span>
              {FLUTE_GROUPS.map((flute) => {
                const active = selectedFlute === flute;
                const fluteLabel =
                  flute === 'Tất cả loại sóng'
                    ? isEn
                      ? 'All Flute Grades'
                      : 'Tất cả loại sóng'
                    : isEn
                      ? FLUTE_GROUP_EN[flute]
                      : flute;
                return (
                  <button
                    key={flute}
                    type="button"
                    onClick={() => setSelectedFlute(flute)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] ${
                      active
                        ? 'border-[#274E91] bg-[#274E91]/10 text-[#274E91] font-semibold'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                    }`}
                  >
                    {fluteLabel}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-slate-500 font-mono tabular-nums">
              {isEn
                ? `Showing ${filteredProducts.length} / ${localizedProducts.length} solutions`
                : `Hiển thị ${filteredProducts.length} / ${localizedProducts.length} giải pháp`}
            </span>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <p className="font-display text-lg font-bold text-slate-900">
              {isEn
                ? 'No product lines match the selected filters'
                : 'Không tìm thấy dòng sản phẩm phù hợp với bộ lọc hiện tại'}
            </p>
            <p className="text-sm text-slate-600 mt-2">
              {isEn
                ? 'Please try another keyword or reset category and flute grade filters.'
                : 'Vui lòng thử từ khóa khác hoặc đặt lại bộ lọc danh mục và chủng loại sóng.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Tất cả');
                setSelectedFlute('Tất cả loại sóng');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-colors cursor-pointer"
            >
              {isEn ? 'Reset Filters' : 'Đặt lại bộ lọc'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const isSpotlight = Boolean(
                product.image &&
                  selectedCategory === 'Tất cả' &&
                  selectedFlute === 'Tất cả loại sóng' &&
                  !normalizedQuery
              );
              const displayCategory = isEn ? PRODUCT_CATEGORY_EN[product.category] : product.category;
              const displayFlute = isEn ? FLUTE_GROUP_EN[product.fluteGroup] : product.fluteGroup;
              const isGreen = product.category === 'Giải Pháp Xanh Bền Vững';
              return (
                <article
                  key={product.id}
                  className={`group flex flex-col bg-white border border-slate-200 hover:border-[#274E91]/40 hover:-translate-y-1 hover:shadow-lg rounded-xl overflow-hidden transition-all duration-300 ${
                    isSpotlight ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                  }`}
                >
                  <Link
                    to={`/san-pham/${product.id}`}
                    className={`ojx-img-glare group/img block relative overflow-hidden bg-slate-50 border-b border-slate-200 ${
                      isSpotlight ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    {product.image ? (
                      <>
                        <ResilientImage
                          src={product.image}
                          alt={product.name}
                          fallbackLabel={product.name}
                          className="w-full h-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-[1.06]"
                        />
                        <span aria-hidden="true" className="ojx-sheen" />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        />
                        <div className="absolute inset-x-0 bottom-0 z-20 p-4 flex items-center justify-between text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                          <span className="text-xs font-semibold tracking-wide">
                            {isEn ? 'View specifications' : 'Xem thông số kỹ thuật'}
                          </span>
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-full transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                        <ProductDiagramSvg type={product.svgDiagramType ?? 'flute'} />
                      </div>
                    )}
                  </Link>

                  <div className="flex-1 flex flex-col justify-between p-6">
                    <div>
                      <p
                        className={`text-xs font-medium ${
                          isGreen ? 'text-[#2D6A4F]' : 'text-slate-500'
                        }`}
                      >
                        {displayCategory} · {displayFlute}
                      </p>
                      <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-1.5 tracking-tight">
                        <Link
                          to={`/san-pham/${product.id}`}
                          className="hover:text-[#274E91] transition-colors"
                        >
                          {product.name}
                        </Link>
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed mt-2.5">
                        {product.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="text-xs font-semibold text-slate-600 hover:text-[#274E91] underline underline-offset-4 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
                      >
                        {isEn ? 'Quick Specs' : 'Xem nhanh thông số'}
                      </button>

                      <Link
                        to={`/san-pham/${product.id}`}
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#274E91] hover:text-[#1E3D73] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
                      >
                        <span>{isEn ? 'Details' : 'Chi tiết'}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* 8-Flute Technical Comparison Matrix (Omotenashi Engineering Tool) */}
        <div id="bang-so-sanh-song" className="mt-14 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#274E91]">
                {isEn
                  ? 'Corrugated Board Engineering Reference · JIS Standard'
                  : 'Bảng tra cứu kỹ thuật cho kỹ sư đóng gói · Chuẩn JIS'}
              </p>
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-1">
                {isEn
                  ? 'Comparison of 8 Flute Profiles (A, B, C, E, AA, AB, CB, EB)'
                  : 'Bảng so sánh thông số 8 loại sóng carton (A, B, C, E, AA, AB, CB, EB)'}
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-500">
              {isEn ? 'Thickness tolerance ±0.2 mm' : 'Dung sai chiều cao sóng ±0,2 mm'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 bg-[#F4F6FA]">
                  <th className="px-5 py-3.5">{isEn ? 'Flute' : 'Mã sóng'}</th>
                  <th className="px-5 py-3.5">{isEn ? 'Board Wall' : 'Kết cấu lớp'}</th>
                  <th className="px-5 py-3.5">{isEn ? 'Height (mm)' : 'Độ dày (mm)'}</th>
                  <th className="px-5 py-3.5">{isEn ? 'Flutes / 30cm' : 'Bước sóng / 30cm'}</th>
                  <th className="px-5 py-3.5">{isEn ? 'Strength Profile' : 'Đặc tính chịu lực'}</th>
                  <th className="px-5 py-3.5">{isEn ? 'Print Finish' : 'Khả năng in ấn'}</th>
                  <th className="px-5 py-3.5">{isEn ? 'Typical Usage' : 'Ứng dụng tiêu biểu'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {FLUTE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.code} className="hover:bg-[#F4F6FA]/70 transition-colors">
                    <td className="px-5 py-3.5 font-mono font-bold text-[#274E91] whitespace-nowrap">
                      {row.code}
                    </td>
                    <td className="px-5 py-3.5 text-slate-900 font-medium whitespace-nowrap">
                      {isEn ? row.wallTypeEn : row.wallTypeVi}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-800 tabular-nums whitespace-nowrap">
                      {row.thicknessMm}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                      {row.pitchCountPer30cm}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700 whitespace-nowrap">
                      {isEn ? row.cushionLevelEn : row.cushionLevelVi}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700 whitespace-nowrap">
                      {isEn ? row.printLevelEn : row.printLevelVi}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600 leading-relaxed min-w-[220px]">
                      {isEn ? row.usageEn : row.usageVi}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Quick Spec Modal with Escape + Scroll-Lock */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="ojx-fade-in bg-white border border-slate-200 rounded-xl max-w-2xl w-full overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-6 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-[#274E91]">
                  {isEn ? PRODUCT_CATEGORY_EN[activeProduct.category] : activeProduct.category} ·{' '}
                  {isEn ? FLUTE_GROUP_EN[activeProduct.fluteGroup] : activeProduct.fluteGroup}
                </p>
                <h3
                  id="product-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1"
                >
                  {activeProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label={isEn ? 'Close specifications dialog' : 'Đóng cửa sổ thông số'}
                className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[65vh] overflow-y-auto">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeProduct.summary}
              </p>

              <dl className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-[#F4F6FA]">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                  <dt className="text-xs font-semibold text-slate-500">
                    {isEn ? 'Flute Structure' : 'Cấu trúc sóng'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-slate-900 font-medium">
                    {activeProduct.technicalDetails.fluteStructure}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                  <dt className="text-xs font-semibold text-slate-500">
                    {isEn ? 'Basis Weight (GSM)' : 'Định lượng giấy'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-slate-900 font-mono tabular-nums">
                    {activeProduct.technicalDetails.gsmRange}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                  <dt className="text-xs font-semibold text-slate-500">
                    {isEn ? 'Mechanical Strength' : 'Độ bền cơ học'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-slate-900">
                    {activeProduct.technicalDetails.compression}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                  <dt className="text-xs font-semibold text-slate-500">
                    {isEn ? 'Printing Technology' : 'Công nghệ in ấn'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-slate-900">
                    {activeProduct.technicalDetails.printing}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                  <dt className="text-xs font-semibold text-slate-500">
                    {isEn ? 'Applications' : 'Ngành ứng dụng'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-slate-900">
                    {activeProduct.technicalDetails.applications}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                  <dt className="text-xs font-semibold text-slate-500">
                    {isEn ? 'Certifications' : 'Chứng nhận áp dụng'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#2D6A4F] font-medium">
                    {activeProduct.technicalDetails.certifications}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-slate-50 border-t border-slate-200">
              <Link
                to={`/san-pham/${activeProduct.id}`}
                onClick={() => setActiveProduct(null)}
                className="text-sm font-semibold text-slate-700 hover:text-slate-900"
              >
                {isEn ? 'Open full spec sheet' : 'Mở trang chi tiết sản phẩm'}
              </Link>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 rounded-lg border border-slate-200 bg-white cursor-pointer"
                >
                  {isEn ? 'Close' : 'Đóng lại'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const chosenName = activeProduct.name;
                    setActiveProduct(null);
                    navigate(`/lien-he?product=${encodeURIComponent(chosenName)}`);
                  }}
                  className="px-5 py-2 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-colors cursor-pointer"
                >
                  {isEn ? 'Request Quote' : 'Yêu cầu báo giá'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
