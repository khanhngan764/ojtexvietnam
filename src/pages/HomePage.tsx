import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Building2, ShieldCheck } from 'lucide-react';
import { HeroCarousel } from '../components/HeroCarousel';
import { SolutionsShowcase } from '../components/SolutionsShowcase';
import { ResilientImage } from '../components/ResilientImage';
import { ProductDiagramSvg } from '../components/ProductDiagramSvg';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import {
  COOPERATION_STEPS,
  CORE_VALUES,
  INDUSTRIES_SERVED,
} from '../data/ojitextData';
import {
  COOPERATION_STEPS_EN,
  CORE_VALUES_EN,
  INDUSTRIES_SERVED_EN,
  NEWS_CATEGORY_EN,
  PRODUCT_CATEGORY_EN,
  FLUTE_GROUP_EN,
  localizeBranch,
  localizeNewsArticle,
  localizeProduct,
} from '../data/bilingualData';

export function HomePage() {
  const { products, news, branches } = useSiteData();
  const { language } = useLanguage();
  const isEn = language === 'en';

  const featuredProducts = products.slice(0, 3).map((p) => localizeProduct(p, language));
  const leadNews = news[0] ? localizeNewsArticle(news[0], language) : undefined;
  const recentNews = news.slice(1, 3).map((n) => localizeNewsArticle(n, language));
  const localizedBranches = branches.map((b) => localizeBranch(b, language));

  const cooperationSteps = isEn ? COOPERATION_STEPS_EN : COOPERATION_STEPS;
  const industries = isEn ? INDUSTRIES_SERVED_EN : INDUSTRIES_SERVED;
  const coreValues = isEn ? CORE_VALUES_EN : CORE_VALUES;

  return (
    <>
      {/* 1. Interactive Hero Carousel & 4 KPI Metrics */}
      <HeroCarousel />

      {/* 2. Japanese-Disciplined Corporate Overview: Hairline Dividers & Whitespace Ma (No Nested Boxes) */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Craftsmanship Image with 0.2s Zoom + Sheen */}
            <div className="lg:col-span-5">
              <div className="ojx-img-glare group relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src="/src/assets/images/about_oji_craftsmanship_1796010687569.jpg"
                  alt={
                    isEn
                      ? 'Japanese-standard Kraft paperboard and corrugated flute engineering at Ojitex Vietnam'
                      : 'Nghiên cứu kết cấu giấy Kraft và sóng carton tiêu chuẩn Nhật Bản tại Ojitex Việt Nam'
                  }
                  fallbackLabel="Ojitex Việt Nam · Tập đoàn Oji Holdings"
                  className="w-full h-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <span aria-hidden="true" className="ojx-sheen" />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent transition-opacity duration-200"
                />
                <div className="absolute inset-x-0 bottom-0 z-20 p-6">
                  <p className="font-mono text-[11px] font-semibold tracking-wide text-[#9DB8E8]">
                    {isEn ? 'Oji Holdings Group · Japan' : 'Tập đoàn Oji Holdings · Nhật Bản'}
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold text-white mt-1 leading-snug">
                    {isEn
                      ? '100% Japanese Investment · 150+ Years Paper & Packaging Heritage'
                      : '100% Vốn đầu tư Nhật Bản · Hơn 150 năm di sản ngành giấy & bao bì'}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Flattened Architectural Typography with Hairline Separators */}
            <div className="lg:col-span-7 space-y-7">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#274E91] mb-2">
                  {isEn ? 'About Ojitex (Vietnam) Co., Ltd.' : 'Về Công ty TNHH Ojitex (Việt Nam)'}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight text-balance">
                  {isEn
                    ? 'Pioneering sustainable corrugated packaging toward a greener future'
                    : 'Tiên phong giải pháp bao bì carton bền vững hướng đến tương lai xanh'}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                  {isEn
                    ? 'Established in Vietnam in 2000 as a subsidiary of Japan’s Oji Holdings Group, Ojitex continuously advances corrugated carton manufacturing, Offset packaging, and eco-friendly structural solutions from North to South Vietnam.'
                    : 'Khởi đầu tại Việt Nam từ năm 2000, Công ty TNHH Ojitex (Việt Nam) trực thuộc Tập đoàn Oji Holdings Nhật Bản không ngừng phát triển công nghệ sản xuất thùng carton gợn sóng, bao bì hộp Offset và giải pháp đóng gói thân thiện môi trường trải dài từ Bắc vào Nam.'}
                </p>
              </div>

              {/* Flattened Vision & Mission (No Cards-within-Cards) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold tracking-wide text-[#274E91]">
                    {isEn ? 'Vision' : 'Tầm nhìn'}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {isEn
                      ? 'To become Vietnam’s leading corrugated packaging company, pioneering sustainable solutions that contribute to a greener future for clients and society.'
                      : 'Trở thành công ty bao bì carton dẫn đầu Việt Nam, tiên phong về giải pháp bền vững, góp phần xây dựng tương lai xanh cho khách hàng và xã hội.'}
                  </p>
                </div>

                <div className="space-y-1.5 sm:border-l sm:border-slate-200 sm:pl-6">
                  <div className="text-xs font-semibold tracking-wide text-[#274E91]">
                    {isEn ? 'Mission' : 'Sứ mệnh'}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {isEn
                      ? 'Delivering high-quality, sustainable packaging solutions while building an environmentally responsible value chain alongside our partners.'
                      : 'Cung cấp giải pháp bao bì chất lượng và bền vững, cùng khách hàng tạo nên chuỗi giá trị thân thiện với môi trường, vì sự phát triển lâu dài.'}
                  </p>
                </div>
              </div>

              {/* Flattened 6 Core Values Index Strip */}
              <div className="pt-6 border-t border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wide text-slate-600">
                    {isEn ? '6 Foundational Core Values' : '6 Giá trị cốt lõi nền tảng'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2D6A4F]">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>
                      {isEn
                        ? 'Responsibility first · SMETA & ISO 14001'
                        : 'Trách nhiệm là nền tảng · Chuẩn SMETA & ISO 14001'}
                    </span>
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 bg-[#F4F6FA] border border-slate-200/80 rounded-xl p-4 sm:p-5">
                  {coreValues.map((value, idx) => (
                    <div key={value} className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#274E91] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span className="text-sm font-semibold text-slate-900">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-6">
                <Link
                  to="/lich-su-hinh-thanh.html"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#274E91] hover:text-[#1E3D73] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
                >
                  <span>
                    {isEn ? 'Explore history & company profile' : 'Tìm hiểu lịch sử & hồ sơ năng lực'}
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/mang-luoi-chi-nhanh"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#274E91] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
                >
                  <span>{isEn ? 'Nationwide plant network' : 'Hệ thống nhà máy toàn quốc'}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 6 Innovative Solutions Showcase */}
      <SolutionsShowcase />

      {/* 4. Featured Products Preview */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#274E91] mb-2">
                {isEn ? 'Core Product Lines' : 'Sản phẩm chủ lực'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight text-balance">
                {isEn
                  ? 'RSC Cartons, Wrap Around & A–EB Corrugated Sheets'
                  : 'Thùng carton RSC, Wrap Around và hệ thống tấm sóng A–EB'}
              </h2>
            </div>

            <Link
              to="/san-pham"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#274E91] hover:text-[#1E3D73] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
            >
              <span>{isEn ? 'View full catalog' : 'Xem tất cả sản phẩm'}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProducts.map((product) => {
              const displayCategory = isEn ? PRODUCT_CATEGORY_EN[product.category] : product.category;
              const displayFlute = isEn ? FLUTE_GROUP_EN[product.fluteGroup] : product.fluteGroup;
              const isGreen = product.category === 'Giải Pháp Xanh Bền Vững';
              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-white border border-slate-200 hover:border-[#274E91]/40 hover:-translate-y-1 hover:shadow-lg rounded-xl overflow-hidden transition-all duration-300"
                >
                  <Link
                    to={`/san-pham/${product.id}`}
                    className="ojx-img-glare group/img relative block aspect-[4/3] bg-slate-50 border-b border-slate-200 overflow-hidden"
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
                          className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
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
                        {displayCategory}
                      </p>
                      <h3 className="font-display text-lg font-bold text-slate-900 mt-1.5 tracking-tight">
                        <Link
                          to={`/san-pham/${product.id}`}
                          className="hover:text-[#274E91] transition-colors"
                        >
                          {product.name}
                        </Link>
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mt-2">
                        {product.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-500 truncate">{displayFlute}</span>
                      <Link
                        to={`/san-pham/${product.id}`}
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#274E91] hover:text-[#1E3D73] whitespace-nowrap shrink-0"
                      >
                        <span>{isEn ? 'Specifications' : 'Xem thông số'}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Member Factories Network, Cooperation Process & Industries Served */}
      <section className="py-16 lg:py-20 bg-[#F4F6FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: 4-Step B2B Process */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#274E91] mb-2">
                {isEn ? 'Japanese Cooperation Workflow' : 'Quy trình hợp tác chuẩn Nhật Bản'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                {isEn
                  ? 'From packing line audit to Just-In-Time delivery'
                  : 'Từ khảo sát dây chuyền đến giao hàng Just-In-Time'}
              </h2>

              <div className="mt-8 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
                {cooperationSteps.map((item) => (
                  <div
                    key={item.step}
                    className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline hover:bg-slate-50/70 transition-colors duration-150"
                  >
                    <div className="sm:col-span-5 flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#274E91] tabular-nums shrink-0">
                        {item.step}
                      </span>
                      <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
                        {item.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-7 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Industries Served */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-wide text-[#274E91] mb-2">
                  {isEn ? 'Industries Served' : 'Ngành hàng phục vụ'}
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900 tracking-tight">
                  {isEn
                    ? 'Trusted across key manufacturing supply chains'
                    : 'Đồng hành cùng chuỗi cung ứng trọng điểm'}
                </h3>

                <div className="mt-5 divide-y divide-slate-100">
                  {industries.map((ind) => (
                    <div key={ind.name} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="text-sm font-semibold text-slate-900">{ind.name}</div>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        {ind.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200">
                  <div className="text-xs text-slate-500 mb-3">
                    {isEn ? '6 Core Values: ' : '6 Giá trị cốt lõi: '}
                    <span className="font-medium text-slate-800">{coreValues.join(' · ')}</span>
                  </div>
                  <Link
                    to="/chung-nhan-dat-duoc.html"
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#274E91] hover:text-[#1E3D73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
                  >
                    <span>
                      {isEn
                        ? `View certifications & ${branches.length} regional clusters · 6 plants`
                        : `Xem chứng nhận & ${branches.length} cụm chi nhánh · 6 nhà máy`}
                    </span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Nationwide Facility & Affiliate Network */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#274E91] mb-1.5">
                  {isEn
                    ? '4 Regional Clusters · 6 Affiliated Plants Nationwide'
                    : '4 Cụm chi nhánh · 6 Nhà máy liên kết toàn quốc'}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  {isEn
                    ? 'Ojitex Vietnam Plant Network & United Packaging Co., Ltd.'
                    : 'Mạng lưới nhà máy Ojitex Việt Nam & Công ty TNHH Bao bì United'}
                </h3>
              </div>
              <Link
                to="/mang-luoi-chi-nhanh"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#274E91] hover:text-[#1E3D73] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
              >
                <span>{isEn ? 'Explore branch map' : 'Xem bản đồ chi nhánh'}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {localizedBranches.map((branch) => (
                <Link
                  key={branch.id}
                  to="/mang-luoi-chi-nhanh"
                  className="group bg-[#F4F6FA] hover:bg-white border border-slate-200 hover:border-[#274E91]/40 hover:-translate-y-0.5 hover:shadow-sm rounded-lg p-4 flex flex-col justify-between transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#274E91]">
                      <span className="inline-flex items-center gap-1.5 min-w-0">
                        <Building2 className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{branch.region}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </div>
                    <h4 className="font-display text-sm font-bold text-slate-900 mt-1.5 group-hover:text-[#274E91] transition-colors">
                      {branch.name}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {branch.address}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-200/80 font-mono text-[11px] text-slate-600 tabular-nums">
                    Tel: {branch.phone}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Latest News Preview */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#274E91] mb-2">
                {isEn ? 'News & Initiatives' : 'Tin tức & Hoạt động'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                {isEn
                  ? 'Exhibitions, workplace safety & green packaging milestones'
                  : 'Cập nhật sự kiện, an toàn lao động và sáng kiến xanh'}
              </h2>
            </div>

            <Link
              to="/tin-tuc"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#274E91] hover:text-[#1E3D73] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
            >
              <span>{isEn ? 'View all news' : 'Xem tất cả tin tức'}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {leadNews && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <article className="group lg:col-span-7 flex flex-col bg-[#F4F6FA] border border-slate-200 hover:border-[#274E91]/40 hover:shadow-md rounded-xl overflow-hidden transition-all duration-300">
                {leadNews.image && (
                  <Link
                    to={`/tin-tuc/${leadNews.id}`}
                    className="ojx-img-glare group/img relative block aspect-[16/9] bg-slate-100 border-b border-slate-200 overflow-hidden"
                  >
                    <ResilientImage
                      src={leadNews.image}
                      alt={leadNews.title}
                      fallbackLabel={leadNews.title}
                      className="w-full h-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-[1.06]"
                    />
                    <span aria-hidden="true" className="ojx-sheen" />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    />
                  </Link>
                )}

                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span
                        className={`font-semibold ${
                          leadNews.category === 'Phát triển bền vững'
                            ? 'text-[#2D6A4F]'
                            : 'text-[#274E91]'
                        }`}
                      >
                        {isEn ? NEWS_CATEGORY_EN[leadNews.category] : leadNews.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{leadNews.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadNews.readTime}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-2.5 tracking-tight">
                      <Link
                        to={`/tin-tuc/${leadNews.id}`}
                        className="hover:text-[#274E91] transition-colors"
                      >
                        {leadNews.title}
                      </Link>
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-2.5">
                      {leadNews.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80">
                    <Link
                      to={`/tin-tuc/${leadNews.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#274E91] hover:text-[#1E3D73]"
                    >
                      <span>{isEn ? 'Read article' : 'Đọc bài viết'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>

              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                {recentNews.map((article) => (
                  <article
                    key={article.id}
                    className="flex-1 bg-[#F4F6FA] hover:bg-white border border-slate-200 hover:border-[#274E91]/40 hover:-translate-y-0.5 hover:shadow-sm rounded-xl p-6 flex flex-col justify-between transition-all duration-200"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span
                          className={`font-semibold ${
                            article.category === 'Phát triển bền vững'
                              ? 'text-[#2D6A4F]'
                              : 'text-[#274E91]'
                          }`}
                        >
                          {isEn ? NEWS_CATEGORY_EN[article.category] : article.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{article.date}</span>
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 mt-2 tracking-tight">
                        <Link
                          to={`/tin-tuc/${article.id}`}
                          className="hover:text-[#274E91] transition-colors"
                        >
                          {article.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mt-2">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-4">
                      <Link
                        to={`/tin-tuc/${article.id}`}
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-900 hover:text-[#274E91]"
                      >
                        <span>{isEn ? 'View details' : 'Xem chi tiết'}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {!leadNews && (
            <div className="bg-[#F4F6FA] border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-600">
              {isEn ? 'No news articles published yet.' : 'Chưa có bài viết tin tức nào được đăng tải.'}
            </div>
          )}
        </div>
      </section>

      {/* 7. Compact CTA Band */}
      <section className="py-14 lg:py-16 bg-[#F4F6FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0F172A] rounded-xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-slate-800">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#9DB8E8] mb-2">
                {isEn
                  ? 'Engineering Consultation & Corporate Quotes'
                  : 'Hỗ trợ kỹ thuật & Báo giá doanh nghiệp'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
                {isEn
                  ? 'Need corrugated structural optimization or 24-hour CAD samples?'
                  : 'Cần tối ưu kết cấu thùng carton hoặc nhận mẫu thử trong 24 giờ?'}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-2.5 leading-relaxed">
                {isEn
                  ? 'Our engineering and sales desks across Bien Hoa, Long Thanh, Binh Duong, and Hai Phong are ready to inspect your packing line directly.'
                  : 'Đội ngũ kỹ sư và kinh doanh tại Biên Hòa, Long Thành, Bình Dương và Hải Phòng luôn sẵn sàng tư vấn trực tiếp cho nhà máy của bạn.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/lien-he"
                className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:ring-[#9DB8E8]"
              >
                <span>{isEn ? 'Request a Quote' : 'Gửi yêu cầu báo giá'}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/mang-luoi-chi-nhanh"
                className="inline-flex items-center px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8]"
              >
                {isEn ? 'View Plant Network' : 'Xem hệ thống nhà máy'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
