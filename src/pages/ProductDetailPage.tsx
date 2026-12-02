import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Printer } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import {
  FLUTE_GROUP_EN,
  PRODUCT_CATEGORY_EN,
  localizeProduct,
} from '../data/bilingualData';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { ProductDiagramSvg } from '../components/ProductDiagramSvg';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products } = useSiteData();
  const { language } = useLanguage();
  const isEn = language === 'en';

  const rawProduct = products.find((p) => p.id === id);

  if (!rawProduct) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          {isEn ? 'Product not found' : 'Không tìm thấy thông tin sản phẩm'}
        </h1>
        <p className="text-sm text-slate-600 mt-2">
          {isEn
            ? 'The requested product code may have changed or is currently unavailable.'
            : 'Sản phẩm bạn tìm kiếm có thể đã thay đổi mã hoặc chưa được cập nhật.'}
        </p>
        <Link
          to="/san-pham"
          className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEn ? 'Back to Product Catalog' : 'Quay lại danh mục sản phẩm'}</span>
        </Link>
      </div>
    );
  }

  const product = localizeProduct(rawProduct, language);
  const displayCategory = isEn ? PRODUCT_CATEGORY_EN[product.category] : product.category;
  const displayFlute = isEn ? FLUTE_GROUP_EN[product.fluteGroup] : product.fluteGroup;

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3)
    .map((p) => localizeProduct(p, language));

  const handlePrintSpecSheet = () => {
    window.print();
  };

  return (
    <>
      <PageHeader
        kicker={`${displayCategory} · ${displayFlute}`}
        title={product.name}
        description={product.summary}
        breadcrumbs={[
          { label: isEn ? 'Products' : 'Sản phẩm', to: '/san-pham' },
          { label: product.name },
        ]}
      />

      <section className="py-12 lg:py-16 bg-[#F4F6FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Visual / Technical Diagram */}
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="ojx-img-glare group relative aspect-[4/3] bg-slate-50 overflow-hidden">
                {product.image ? (
                  <>
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                    <span aria-hidden="true" className="ojx-sheen" />
                  </>
                ) : (
                  <ProductDiagramSvg type={product.svgDiagramType ?? 'flute'} />
                )}
              </div>
              <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <span>
                  {isEn
                    ? 'Ojitex Vietnam Manufacturing Standard'
                    : 'Tiêu chuẩn sản xuất Ojitex Việt Nam'}
                </span>
                <span className="font-mono text-slate-700">{displayFlute}</span>
              </div>
            </div>

            {/* Technical Specifications Table & A4 Print Omotenashi Feature */}
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {isEn
                      ? 'Standard Technical Specifications'
                      : 'Hồ sơ thông số kỹ thuật tiêu chuẩn'}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {isEn
                      ? 'Dimensions, paper GSM grades, and Flexo/Offset print colors can be customized to your line requirements.'
                      : 'Có thể tùy chỉnh kích thước, định lượng giấy và màu in Flexo/Offset theo yêu cầu thực tế.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handlePrintSpecSheet}
                  className="ojx-no-print inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#274E91] bg-[#EEF4FC] hover:bg-[#dfe9f8] border border-[#274E91]/20 rounded-lg transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91]"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Print Spec Sheet (A4)' : 'In bảng thông số (A4)'}</span>
                </button>
              </div>

              <dl className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-[#F4F6FA]">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3.5">
                  <dt className="text-xs font-semibold text-slate-500">
                    {isEn ? 'Flute Structure' : 'Cấu trúc sóng'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-slate-900 font-medium">
                    {product.technicalDetails.fluteStructure}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3.5">
                  <dt className="text-xs font-semibold text-slate-500">
                    {isEn ? 'Basis Weight (GSM)' : 'Định lượng giấy'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-slate-900 font-mono tabular-nums">
                    {product.technicalDetails.gsmRange}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3.5">
                  <dt className="text-xs font-semibold text-slate-500">
                    {isEn ? 'Mechanical Strength' : 'Độ bền cơ học'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-slate-900">
                    {product.technicalDetails.compression}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3.5">
                  <dt className="text-xs font-semibold text-slate-500">
                    {isEn ? 'Printing Technology' : 'Công nghệ in ấn'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-slate-900">
                    {product.technicalDetails.printing}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3.5">
                  <dt className="text-xs font-semibold text-slate-500">
                    {isEn ? 'Applications' : 'Ngành ứng dụng'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-slate-900">
                    {product.technicalDetails.applications}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3.5">
                  <dt className="text-xs font-semibold text-slate-500">
                    {isEn ? 'Certifications' : 'Chứng nhận áp dụng'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#2D6A4F] font-semibold">
                    {product.technicalDetails.certifications}
                  </dd>
                </div>
              </dl>

              <div className="ojx-no-print flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate(`/lien-he?product=${encodeURIComponent(product.name)}`)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-colors cursor-pointer"
                >
                  <span>
                    {isEn ? 'Request Quote for This Product' : 'Yêu cầu báo giá sản phẩm này'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  to="/san-pham"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-700 hover:text-slate-900 border border-slate-200 rounded-lg bg-white"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{isEn ? 'Product Catalog' : 'Danh mục sản phẩm'}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Related Products (Hidden in A4 print output) */}
          <div className="ojx-no-print mt-16 pt-12 border-t border-slate-200">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-6">
              {isEn ? 'Related Packaging Solutions' : 'Các giải pháp bao bì liên quan'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/san-pham/${rel.id}`}
                  className="bg-white border border-slate-200 hover:border-[#274E91]/40 rounded-xl p-6 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {isEn ? PRODUCT_CATEGORY_EN[rel.category] : rel.category}
                    </p>
                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 mt-1.5">
                      {rel.name}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 line-clamp-2">{rel.summary}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#274E91]">
                    <span>{isEn ? 'Specifications' : 'Xem thông số'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
