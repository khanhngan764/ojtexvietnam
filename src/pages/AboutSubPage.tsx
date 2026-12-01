import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Compass, Leaf, ShieldCheck, Target } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EnhancedMediaFrame } from '../components/EnhancedMediaFrame';
import {
  ABOUT_SUBMENUS,
  CERTIFICATIONS_LIST,
  DETAILED_CORE_VALUES,
  DETAILED_HISTORY_TIMELINE,
  QUALITY_TESTING_MATRIX,
  type AboutSubPageKey,
} from '../data/aboutMenuData';
import {
  CERTIFICATIONS_EN,
  CERT_FACILITY_MATRIX,
  DETAILED_CORE_VALUES_EN,
  DETAILED_HISTORY_EN,
  QUALITY_TESTING_EN,
} from '../data/bilingualData';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';

interface AboutSubPageProps {
  section: AboutSubPageKey;
}

const PAGE_HEADERS: Record<
  AboutSubPageKey,
  {
    vi: { kicker: string; title: string; description: string; breadcrumb: string };
    en: { kicker: string; title: string; description: string; breadcrumb: string; docTitle: string };
  }
> = {
  overview: {
    vi: {
      kicker: 'Giới thiệu chung · Công ty TNHH Ojitex (Việt Nam)',
      title: 'Doanh nghiệp bao bì carton 100% vốn Nhật Bản trực thuộc Tập đoàn Oji Holdings',
      description:
        'Khởi đầu tại Việt Nam từ năm 2000, Ojitex không ngừng chuyển giao công nghệ sản xuất thùng carton gợn sóng, bao bì hộp Offset và giải pháp đóng gói bền vững trải dài từ Bắc vào Nam.',
      breadcrumb: 'Giới thiệu chung',
    },
    en: {
      kicker: 'Company Overview · Ojitex (Vietnam) Co., Ltd.',
      title: '100% Japanese-invested corrugated packaging manufacturer under Oji Holdings',
      description:
        'Operating in Vietnam since 2000, Ojitex transfers Japanese corrugated carton technology, Offset box production, and sustainable packaging engineering nationwide.',
      breadcrumb: 'Company Overview',
      docTitle: 'Company Overview — Ojitex Vietnam | Oji Holdings Group',
    },
  },
  history: {
    vi: {
      kicker: 'Lịch sử hình thành · Hơn 25 năm Di sản xanh',
      title: 'Hành trình từ nhà máy Biên Hòa II đến mạng lưới cung ứng toàn quốc',
      description:
        'Kế thừa di sản hơn 150 năm ngành giấy của Tập đoàn Oji Holdings Nhật Bản, Ojitex Việt Nam bền bỉ mở rộng năng lực sản xuất và chuẩn mực bao bì xanh qua từng cột mốc.',
      breadcrumb: 'Lịch sử hình thành',
    },
    en: {
      kicker: 'History & Milestones · 25+ Years Green Legacy',
      title: 'From our first Bien Hoa II plant to a nationwide supply network',
      description:
        'Building on Oji Holdings’ 150+ years of papermaking heritage, Ojitex Vietnam has steadily expanded regional plant capacity and sustainable packaging standards.',
      breadcrumb: 'History & Milestones',
      docTitle: 'History & Milestones — Ojitex Vietnam | 25+ Years of Growth',
    },
  },
  'mission-vision': {
    vi: {
      kicker: 'Định hướng chiến lược · Ojitex Việt Nam',
      title: 'Sứ mệnh và Tầm nhìn kiến tạo chuỗi cung ứng bao bì bền vững',
      description:
        'Mọi thiết kế kết cấu và quyết định đầu tư công nghệ tại Ojitex đều hướng về mục tiêu tối ưu bảo vệ sản phẩm, giảm dấu chân carbon và đồng hành lâu dài cùng khách hàng.',
      breadcrumb: 'Sứ mệnh, Tầm nhìn',
    },
    en: {
      kicker: 'Strategic Direction · Ojitex Vietnam',
      title: 'Mission & Vision shaping sustainable packaging supply chains',
      description:
        'Every structural design and equipment investment at Ojitex aims to maximize product protection, lower carbon footprint, and build lasting partner value.',
      breadcrumb: 'Mission & Vision',
      docTitle: 'Mission & Vision — Ojitex Vietnam | Green Packaging Future',
    },
  },
  'core-values': {
    vi: {
      kicker: 'Văn hóa doanh nghiệp · 6 Trụ cột nền tảng',
      title: '6 Giá trị cốt lõi định hình chuẩn mực Ojitex mỗi ngày',
      description:
        'Trách nhiệm · Sáng tạo · Hợp tác · Bền vững · Kỷ luật · Chính trực — sáu giá trị xuyên suốt trong từng bản vẽ CAD, dây chuyền sóng và dịch vụ giao hàng Just-In-Time.',
      breadcrumb: 'Giá trị cốt lõi',
    },
    en: {
      kicker: 'Corporate Culture · 6 Core Pillars',
      title: '6 Core Values defining the Ojitex standard every day',
      description:
        'Responsibility · Innovation · Cooperation · Sustainability · Discipline · Integrity — embedded across every CAD drawing, corrugator run, and Just-In-Time delivery.',
      breadcrumb: 'Core Values',
      docTitle: 'Core Values — Ojitex Vietnam | 6 Foundational Pillars',
    },
  },
  certifications: {
    vi: {
      kicker: 'Hệ thống quản lý & Tuân thủ quốc tế',
      title: 'Chứng nhận chất lượng, môi trường và trách nhiệm xã hội',
      description:
        'Toàn bộ các nhà máy Ojitex Việt Nam vận hành đồng bộ theo hệ thống kiểm định quốc tế ISO 9001, ISO 14001, chuẩn đạo đức kinh doanh SMETA và chuỗi hành trình rừng bền vững FSC-COC.',
      breadcrumb: 'Chứng nhận đạt được',
    },
    en: {
      kicker: 'Management Systems & International Compliance',
      title: 'Quality, environmental, and ethical trade certifications',
      description:
        'Every Ojitex Vietnam facility operates in alignment with ISO 9001 quality management, ISO 14001 environmental stewardship, SMETA 4-Pillar ethics, and FSC-COC forestry traceability.',
      breadcrumb: 'Certifications',
      docTitle: 'Certifications — Ojitex Vietnam | ISO 9001 · ISO 14001 · SMETA · FSC',
    },
  },
};

function CertificationEmblem({ index, isEco }: { index: number; isEco: boolean }) {
  const icons = [Award, Leaf, ShieldCheck, CheckCircle2];
  const Icon = icons[index % icons.length];
  return (
    <div
      className={`w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 ${
        isEco
          ? 'bg-[#ECF4F0] border-[#2D6A4F]/25 text-[#2D6A4F]'
          : 'bg-[#EEF4FC] border-[#274E91]/20 text-[#274E91]'
      }`}
    >
      <Icon className="w-5 h-5" />
    </div>
  );
}

export function AboutSubPage({ section }: AboutSubPageProps) {
  const { branches } = useSiteData();
  const { language } = useLanguage();
  const isEn = language === 'en';

  const headerMeta = isEn ? PAGE_HEADERS[section].en : PAGE_HEADERS[section].vi;
  const currentMenu = ABOUT_SUBMENUS.find((item) => item.key === section) ?? ABOUT_SUBMENUS[0];

  const historyList = isEn ? DETAILED_HISTORY_EN : DETAILED_HISTORY_TIMELINE;
  const valuesList = isEn ? DETAILED_CORE_VALUES_EN : DETAILED_CORE_VALUES;
  const certsList = isEn ? CERTIFICATIONS_EN : CERTIFICATIONS_LIST;
  const testingMatrix = isEn ? QUALITY_TESTING_EN : QUALITY_TESTING_MATRIX;

  useEffect(() => {
    document.title = isEn ? PAGE_HEADERS[section].en.docTitle : currentMenu.documentTitle;
  }, [currentMenu.documentTitle, isEn, section]);

  return (
    <>
      <PageHeader
        kicker={headerMeta.kicker}
        title={headerMeta.title}
        description={headerMeta.description}
        breadcrumbs={[
          { label: isEn ? 'About Us' : 'Giới thiệu', to: '/gioi-thieu-chung.html' },
          { label: headerMeta.breadcrumb },
        ]}
      />

      {/* Sub-navigation bar across all 5 About HTML pages */}
      <div className="bg-[#F4F6FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <nav
            aria-label={isEn ? 'About Us Sub-navigation' : 'Menu con chuyên mục Giới thiệu'}
            className="flex flex-wrap items-center gap-1.5"
          >
            {ABOUT_SUBMENUS.map((item) => {
              const isActive = item.key === section;
              return (
                <Link
                  key={item.key}
                  to={item.path}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] ${
                    isActive
                      ? 'bg-[#274E91] text-white font-semibold shadow-2xs'
                      : 'bg-white text-slate-600 hover:text-[#274E91] hover:bg-blue-50/70 border border-slate-200'
                  }`}
                >
                  {isEn ? item.labelEn : item.labelVi}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Section-Specific Body with Alternating Surface Rhythm (#FFFFFF <-> #F4F6FA) */}
      <div key={`${section}-${language}`} className="ojx-fade-in">
        {section === 'overview' && (
          <>
            <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                  <div className="lg:col-span-6 min-w-0 flex">
                    <EnhancedMediaFrame
                      src="/assets/aistudio/Ojislide2_4547796c.jpg"
                      alt={
                        isEn
                          ? 'Ojitex (Vietnam) Co., Ltd. Headquarters & Plant in Bien Hoa II Industrial Park'
                          : 'Trụ sở chính và nhà máy Công ty TNHH Ojitex (Việt Nam) tại KCN Biên Hòa II'
                      }
                      kicker={isEn ? 'Bien Hoa II IP · Dong Nai' : 'KCN Biên Hòa II · Đồng Nai'}
                      caption={
                        isEn
                          ? 'Headquarters & Japanese-Standard Corrugated Packaging Complex'
                          : 'Trụ sở chính & Tổ hợp sản xuất bao bì carton chuẩn Nhật Bản'
                      }
                      aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px]"
                      imgClassName="object-[22%_center]"
                    />
                  </div>

                  <div className="lg:col-span-6 min-w-0 bg-[#F4F6FA] border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                    <div className="space-y-4">
                      <p className="text-xs font-semibold tracking-wide text-[#274E91]">
                        {isEn ? 'Corporate Profile' : 'Hồ sơ doanh nghiệp'}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                        {isEn
                          ? 'Trusted packaging partner for FDI, electronics, and FMCG leaders'
                          : 'Đối tác bao bì tin cậy của khối FDI, điện tử và hàng tiêu dùng'}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {isEn
                          ? 'Ojitex (Vietnam) Co., Ltd. is a 100% Japanese-owned enterprise directly under Oji Holdings Corporation — Japan’s premier paper and packaging group with over 150 years of heritage.'
                          : 'Công ty TNHH Ojitex (Việt Nam) là doanh nghiệp 100% vốn đầu tư Nhật Bản trực thuộc Tập đoàn Oji Holdings — tập đoàn giấy và bao bì hàng đầu Nhật Bản với lịch sử hơn 150 năm phát triển.'}
                      </p>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {isEn
                          ? 'Since commissioning our first Bien Hoa II plant in 2000, Ojitex has scaled 3–7 ply corrugated cartons, Offset boxes, A–EB technical sheets, and automated Wrap Around packaging nationwide.'
                          : 'Từ nền tảng nhà máy đầu tiên đặt tại KCN Biên Hòa II năm 2000, Ojitex đã phát triển đồng bộ hệ thống sản xuất thùng carton gợn sóng 3–7 lớp, bao bì hộp Offset, tấm sóng kỹ thuật A–EB và giải pháp đóng gói tự động Wrap Around phục vụ từ Bắc vào Nam.'}
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div>
                        <div className="font-display text-2xl font-bold text-[#274E91] tabular-nums">
                          2000
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">
                          {isEn ? 'Founded in VN' : 'Thành lập tại VN'}
                        </div>
                      </div>
                      <div>
                        <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                          150+
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">
                          {isEn ? 'Oji Heritage Yrs' : 'Năm di sản Oji'}
                        </div>
                      </div>
                      <div>
                        <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                          850+
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">
                          {isEn ? 'Engineers & Staff' : 'Kỹ sư & nhân sự'}
                        </div>
                      </div>
                      <div>
                        <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                          {branches.length} · 6
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">
                          {isEn ? 'Clusters · Plants' : 'Cụm · Nhà máy'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Alternating Surface Band: Factory Capabilities Gallery */}
            <section className="py-12 lg:py-16 bg-[#F4F6FA] border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mb-6">
                  <p className="text-xs font-semibold tracking-wide text-[#274E91] mb-1.5">
                    {isEn ? 'Verified Shop-Floor Capabilities' : 'Năng lực thực tế tại nhà máy'}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    {isEn
                      ? 'Uniting Japanese technology with local supply agility'
                      : 'Kết nối công nghệ Nhật Bản và chuỗi cung ứng bản địa'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <EnhancedMediaFrame
                    src="/src/assets/images/about_oji_craftsmanship_1796010687569.jpg"
                    alt={
                      isEn
                        ? 'Kraft paperboard and flute structural engineering at Ojitex R&D'
                        : 'Nghiên cứu kết cấu giấy Kraft và sóng carton tại phòng R&D Ojitex'
                    }
                    kicker={isEn ? 'Research & Development' : 'Nghiên cứu & Phát triển'}
                    caption={
                      isEn
                        ? 'A–EB structural CAD design & 24-hour physical samples'
                        : 'Thiết kế cấu trúc sóng A–EB và mẫu thử 24 giờ'
                    }
                    aspectClass="aspect-[4/3]"
                  />
                  <EnhancedMediaFrame
                    src="/assets/aistudio/Ojislide3_8dee9f93.jpg"
                    alt={
                      isEn
                        ? 'Green & clean manufacturing campus at Ojitex Vietnam'
                        : 'Khuôn viên nhà máy xanh sạch hiện đại của Ojitex Việt Nam'
                    }
                    kicker={isEn ? 'Manufacturing Infrastructure' : 'Hạ tầng sản xuất'}
                    caption={
                      isEn
                        ? 'Green-certified plant campuses run by Kaizen discipline'
                        : 'Nhà máy chuẩn xanh với quy trình vận hành Kaizen'
                    }
                    aspectClass="aspect-[4/3]"
                  />
                  <EnhancedMediaFrame
                    src="/src/assets/images/team_leadership_studio_1796010688622.jpg"
                    alt={
                      isEn
                        ? 'Japanese and Vietnamese engineers collaborating on packaging optimization'
                        : 'Đội ngũ kỹ sư Nhật Bản và Việt Nam hợp tác nghiên cứu giải pháp đóng gói'
                    }
                    kicker={isEn ? 'Engineering Teams' : 'Đội ngũ chuyên gia'}
                    caption={
                      isEn
                        ? 'Japan–Vietnam specialists optimizing customer packing lines'
                        : 'Chuyên gia Nhật – Việt tối ưu dây chuyền đóng gói'
                    }
                    aspectClass="aspect-[4/3]"
                  />
                </div>
              </div>
            </section>
          </>
        )}

        {section === 'history' && (
          <>
            <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  <div className="lg:col-span-7 min-w-0 flex">
                    <EnhancedMediaFrame
                      src="/assets/aistudio/Ojislide1_bb202a2c.jpg"
                      alt="Ojitex Vietnam 25 Years — Green Legacy, Bright Future"
                      kicker={isEn ? '2000 – 2026 · 25+ Years of Growth' : '2000 – 2026 · 25+ Năm Phát Triển'}
                      caption={
                        isEn
                          ? 'Green Legacy · Bright Future — Sustainable packaging heritage in Vietnam'
                          : 'Green Legacy · Bright Future — Di sản xanh vì tương lai sáng tại Việt Nam'
                      }
                      aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full min-h-[280px]"
                    />
                  </div>

                  <div className="lg:col-span-5 min-w-0 bg-[#F4F6FA] border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-center space-y-4">
                    <p className="text-xs font-semibold tracking-wide text-[#274E91]">
                      {isEn ? 'Oji Holdings Heritage' : 'Nền tảng Tập đoàn Oji Holdings'}
                    </p>
                    <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight text-balance">
                      {isEn
                        ? 'Over a quarter-century supporting Vietnam’s industrial growth'
                        : 'Hơn 1/4 thế kỷ đồng hành cùng tăng trưởng công nghiệp Việt Nam'}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {isEn
                        ? 'Founded in Japan in 1873, Oji Holdings brought sustainable forestry philosophy and modern papermaking into Vietnam through Ojitex in 2000.'
                        : 'Được thành lập từ năm 1873 tại Nhật Bản, Oji Holdings mang triết lý phát triển bền vững với rừng trồng và công nghệ sản xuất giấy hiện đại vào Việt Nam thông qua Ojitex từ năm 2000.'}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {isEn
                        ? 'Across 25+ years, Ojitex Vietnam has grown from one pioneering plant in Dong Nai into 4 regional clusters and 6 affiliated plants serving South, Central, and North Vietnam.'
                        : 'Trải qua hơn 25 năm, Ojitex Việt Nam liên tục mở rộng quy mô từ một nhà máy đầu tiên tại Đồng Nai thành hệ thống 4 cụm chi nhánh với 6 nhà máy phủ khắp miền Nam, miền Trung và miền Bắc.'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Alternating Band: Chronological Milestones */}
            <section className="py-12 lg:py-16 bg-[#F4F6FA] border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div>
                  <div className="max-w-2xl mb-8">
                    <p className="text-xs font-semibold tracking-wide text-[#274E91] mb-1.5">
                      {isEn ? 'Development Timeline' : 'Các cột mốc phát triển'}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                      {isEn
                        ? 'Scale & sustainability milestones from 2000 to 2026'
                        : 'Dấu ấn mở rộng quy mô từ năm 2000 đến 2026'}
                    </h3>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
                    {historyList.map((milestone) => (
                      <div
                        key={milestone.year}
                        className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start hover:bg-[#F4F6FA]/70 transition-colors duration-200"
                      >
                        <div className="lg:col-span-3 flex flex-row lg:flex-col items-baseline justify-between lg:justify-start gap-2">
                          <span className="font-mono text-2xl sm:text-3xl font-bold text-[#274E91] tabular-nums">
                            {milestone.year}
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            {milestone.location}
                          </span>
                        </div>
                        <div className="lg:col-span-9 space-y-2">
                          <h4 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                            {milestone.title}
                          </h4>
                          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                            {milestone.summary}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Documentary Facility Pair */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <EnhancedMediaFrame
                    src="/assets/aistudio/Ojislide2_4547796c.jpg"
                    alt={
                      isEn
                        ? 'Ojitex Vietnam facility in Bien Hoa II Industrial Park'
                        : 'Nhà máy Ojitex Việt Nam tại Khu công nghiệp Biên Hòa II'
                    }
                    kicker={isEn ? 'Milestone 2000' : 'Cột mốc 2000'}
                    caption={
                      isEn
                        ? 'First production complex established in Bien Hoa II IP, Dong Nai'
                        : 'Cơ sở sản xuất đầu tiên đặt nền móng tại KCN Biên Hòa II, Đồng Nai'
                    }
                    aspectClass="aspect-[16/10]"
                  />
                  <EnhancedMediaFrame
                    src="/src/assets/images/hero_ojitext_facility_1796010686480.jpg"
                    alt={
                      isEn
                        ? 'Modern automated corrugated production line at Ojitex Vietnam'
                        : 'Dây chuyền sản xuất bao bì carton hiện đại của Ojitex Việt Nam'
                    }
                    kicker={isEn ? 'Line Modernization' : 'Hiện đại hóa dây chuyền'}
                    caption={
                      isEn
                        ? 'Automated corrugating systems & Just-In-Time logistics dispatch'
                        : 'Hệ thống tạo sóng tự động và kho vận chuẩn hóa Just-In-Time'
                    }
                    aspectClass="aspect-[16/10]"
                  />
                </div>
              </div>
            </section>
          </>
        )}

        {section === 'mission-vision' && (
          <>
            <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                {/* Two Strategic Statement Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  <div className="bg-[#F4F6FA] hover:bg-white border border-slate-200 hover:border-[#274E91]/40 hover:shadow-md rounded-xl p-8 lg:p-10 transition-all duration-200 flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 rounded-lg bg-[#274E91] text-white flex items-center justify-center mb-5">
                        <Compass className="w-5 h-5" />
                      </div>
                      <p className="text-xs font-semibold tracking-wide text-[#274E91]">
                        {isEn ? 'Vision' : 'Tầm nhìn (Vision)'}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2 tracking-tight text-balance">
                        {isEn
                          ? 'Leading sustainable corrugated packaging in Vietnam'
                          : 'Dẫn đầu ngành bao bì carton bền vững tại Việt Nam'}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-4">
                        {isEn
                          ? 'To become Vietnam’s leading corrugated packaging company, pioneering sustainable solutions that build a greener future for customers and society through Japanese intelligent packaging engineering.'
                          : 'Trở thành công ty bao bì carton dẫn đầu Việt Nam, tiên phong về giải pháp bền vững, góp phần xây dựng tương lai xanh cho khách hàng và xã hội thông qua công nghệ đóng gói thông minh chuẩn Nhật Bản.'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#F4F6FA] hover:bg-white border border-slate-200 hover:border-[#274E91]/40 hover:shadow-md rounded-xl p-8 lg:p-10 transition-all duration-200 flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 rounded-lg bg-[#0F172A] text-white flex items-center justify-center mb-5">
                        <Target className="w-5 h-5" />
                      </div>
                      <p className="text-xs font-semibold tracking-wide text-[#2D6A4F]">
                        {isEn ? 'Mission' : 'Sứ mệnh (Mission)'}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2 tracking-tight text-balance">
                        {isEn
                          ? 'Creating an environmentally friendly value chain'
                          : 'Kiến tạo chuỗi giá trị thân thiện môi trường'}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-4">
                        {isEn
                          ? 'Providing quality, sustainable packaging solutions alongside our customers to create eco-responsible value chains and optimize total operating costs for shared long-term prosperity.'
                          : 'Cung cấp giải pháp bao bì chất lượng và bền vững, cùng khách hàng tạo nên chuỗi giá trị thân thiện với môi trường, tối ưu tổng chi phí vận hành vì sự phát triển lâu dài và thịnh vượng chung.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Visual Showcase */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  <EnhancedMediaFrame
                    src="/src/assets/images/news_green_sustainability_1796010687933.jpg"
                    alt={
                      isEn
                        ? 'Environmental sustainability and tree planting initiatives at Ojitex Vietnam'
                        : 'Hoạt động phát triển bền vững và trồng cây xanh tại Ojitex Việt Nam'
                    }
                    kicker={isEn ? 'Environmental Pillar' : 'Trụ cột môi trường'}
                    caption={
                      isEn
                        ? 'Circular recycled fibers, water-based inks & carbon reduction'
                        : 'Kinh tế tuần hoàn giấy tái chế, mực gốc nước & giảm phát thải carbon'
                    }
                    aspectClass="aspect-[16/10]"
                  />
                  <EnhancedMediaFrame
                    src="/src/assets/images/about_oji_craftsmanship_1796010687569.jpg"
                    alt={
                      isEn
                        ? 'Replacing plastic foam with molded corrugated cushioning inserts'
                        : 'Nghiên cứu thay thế mút xốp nhựa bằng khay đệm carton định hình'
                    }
                    kicker={isEn ? 'Structural Innovation' : 'Đổi mới kết cấu'}
                    caption={
                      isEn
                        ? 'Molded paperboard cushions replacing 100% of export EPS foam'
                        : 'Thiết kế khay đệm giấy thay thế hoàn toàn xốp nhựa EPS xuất khẩu'
                    }
                    aspectClass="aspect-[16/10]"
                  />
                </div>
              </div>
            </section>

            {/* Alternating Band: 3 Action Commitments */}
            <section className="py-12 lg:py-16 bg-[#F4F6FA] border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-1.5">
                    <div className="font-mono text-xs font-semibold text-[#2D6A4F]">
                      {isEn ? '01. Green Materials' : '01. Vật liệu xanh'}
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {isEn
                        ? '100% trim waste closed-loop recycled'
                        : '100% giấy biên cắt thu hồi tái chế'}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {isEn
                        ? 'Uses audited Kraft fibers, heavy-metal-free water-based inks, and natural bio-starch adhesives.'
                        : 'Sử dụng giấy Kraft nguồn gốc có kiểm soát, mực in gốc nước không kim loại nặng và keo tinh bột sinh học.'}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <div className="font-mono text-xs font-semibold text-[#274E91]">
                      {isEn ? '02. Supply Chain Efficiency' : '02. Tối ưu chuỗi cung ứng'}
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {isEn ? '10%–15% packaging cost savings' : 'Tiết kiệm 10%–15% chi phí đóng gói'}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {isEn
                        ? 'Applies Saving Cost & Efficient Packing methodologies to maximize export container density.'
                        : 'Áp dụng Saving Cost và Efficient Packing giúp tăng hệ số xếp đầy container xuất khẩu.'}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <div className="font-mono text-xs font-semibold text-[#2D6A4F]">
                      {isEn ? '03. Net-Zero Alignment' : '03. Đồng hành Net-Zero'}
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {isEn ? 'Clean solar energy & water loop' : 'Năng lượng sạch & tuần hoàn nước'}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {isEn
                        ? 'Expands rooftop solar generation and boiler steam recovery across flagship manufacturing plants.'
                        : 'Mở rộng điện mặt trời áp mái và tối ưu hơi nhiệt lò hơi tại các cụm nhà máy trọng điểm.'}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {section === 'core-values' && (
          <>
            <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <EnhancedMediaFrame
                  src="/src/assets/images/team_leadership_studio_1796010688622.jpg"
                  alt={
                    isEn
                      ? 'Ojitex Vietnam engineers collaborating on Kaizen packaging structures'
                      : 'Đội ngũ kỹ sư và chuyên viên Ojitex Việt Nam hợp tác thiết kế bao bì chuẩn Kaizen'
                  }
                  kicker={
                    isEn
                      ? 'Kaizen Culture & Japan–Vietnam Synergy'
                      : 'Văn hóa Kaizen & Hợp tác Nhật – Việt'
                  }
                  caption={
                    isEn
                      ? '6 Core Values put into practice across every design blueprint and factory line'
                      : '6 Giá trị cốt lõi được cụ thể hóa trong từng công đoạn thiết kế và vận hành'
                  }
                  aspectClass="aspect-[16/7] min-h-[260px]"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {valuesList.map((val) => {
                    const isEcoValue = val.index === '04.';
                    return (
                      <div
                        key={val.index}
                        className="bg-[#F4F6FA] hover:bg-white border border-slate-200 hover:border-[#274E91]/40 hover:-translate-y-0.5 hover:shadow-md rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200"
                      >
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <span
                              className={`font-mono text-sm font-bold tabular-nums ${
                                isEcoValue ? 'text-[#2D6A4F]' : 'text-[#274E91]'
                              }`}
                            >
                              {val.index}
                            </span>
                            <span className="text-xs font-medium text-slate-500">{val.subtitle}</span>
                          </div>
                          <h2 className="font-display text-xl font-bold text-slate-900 mt-2">
                            {val.name}
                          </h2>
                          <p className="text-sm text-slate-600 leading-relaxed mt-3">
                            {val.description}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-slate-200/80 text-xs text-slate-700 leading-relaxed">
                          <span
                            className={`font-semibold ${
                              isEcoValue ? 'text-[#2D6A4F]' : 'text-[#274E91]'
                            }`}
                          >
                            {isEn ? 'In Practice: ' : 'Thực hành: '}
                          </span>
                          {val.practice}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Alternating Band: Craftsmanship Pair */}
            <section className="py-12 lg:py-16 bg-[#F4F6FA] border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <EnhancedMediaFrame
                    src="/src/assets/images/product_rsc_flexo_verified_1796033396862.jpg"
                    alt={
                      isEn
                        ? 'High-definition Flexo printed RSC corrugated cartons'
                        : 'Thùng carton RSC in công nghệ cao Flexo sắc nét'
                    }
                    kicker={
                      isEn ? 'Discipline & Production Integrity' : 'Kỷ luật & Chính trực trong sản xuất'
                    }
                    caption={
                      isEn
                        ? 'Multi-color HD Flexo graphics engineered on RSC cartons'
                        : 'Sản phẩm in Flexo đa sắc độ chuẩn xác cao trên thùng đối khẩu RSC'
                    }
                    aspectClass="aspect-[16/10]"
                  />
                  <EnhancedMediaFrame
                    src="/src/assets/images/product_wrap_around_clean_1796033342800.jpg"
                    alt={
                      isEn
                        ? 'Precision Wrap Around cartons for automated packing lines'
                        : 'Thùng carton ôm sát Wrap Around cho dây chuyền đóng gói tự động'
                    }
                    kicker={
                      isEn ? 'Innovation & Engineering Synergy' : 'Sáng tạo & Hợp tác kỹ thuật'
                    }
                    caption={
                      isEn
                        ? 'Wrap Around blanks with ±0.5 mm tolerance for high-speed packers'
                        : 'Kết cấu Wrap Around dung sai ±0,5 mm tối ưu cho dây chuyền tốc độ cao'
                    }
                    aspectClass="aspect-[16/10]"
                  />
                </div>
              </div>
            </section>
          </>
        )}

        {section === 'certifications' && (
          <>
            <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {certsList.map((cert, idx) => {
                    const isEco = cert.code.includes('14001') || cert.code.includes('FSC');
                    return (
                      <div
                        key={cert.code}
                        className="bg-[#F4F6FA] hover:bg-white border border-slate-200 hover:border-[#274E91]/40 hover:-translate-y-0.5 hover:shadow-md rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-200"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p
                                className={`font-mono text-sm font-bold ${
                                  isEco ? 'text-[#2D6A4F]' : 'text-[#274E91]'
                                }`}
                              >
                                {cert.code}
                              </p>
                              <h2 className="font-display text-xl font-bold text-slate-900 mt-1">
                                {cert.title}
                              </h2>
                            </div>
                            <CertificationEmblem index={idx} isEco={isEco} />
                          </div>
                          <p className="text-sm text-slate-700 leading-relaxed mt-4">{cert.scope}</p>
                          <p className="text-sm text-slate-600 leading-relaxed mt-2">{cert.body}</p>
                        </div>

                        <div
                          className={`mt-5 pt-4 border-t border-slate-200/80 text-xs font-semibold ${
                            isEco ? 'text-[#2D6A4F]' : 'text-[#274E91]'
                          }`}
                        >
                          {cert.metrics}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Quality Lab & Green Campus Photos */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <EnhancedMediaFrame
                    src="/assets/aistudio/Ojislide3_8dee9f93.jpg"
                    alt={
                      isEn
                        ? 'Ojitex Vietnam green manufacturing campus certified ISO 14001 & SMETA'
                        : 'Khuôn viên nhà máy Ojitex đạt chuẩn ISO 14001 và SMETA'
                    }
                    kicker="ISO 14001 · SMETA"
                    caption={
                      isEn
                        ? 'Clean manufacturing environment & OAP workplace safety system'
                        : 'Môi trường sản xuất xanh sạch và hệ thống kiểm soát an toàn OAP'
                    }
                    aspectClass="aspect-[16/10]"
                  />
                  <EnhancedMediaFrame
                    src="/src/assets/images/hero_ojitext_facility_1796010686480.jpg"
                    alt={
                      isEn
                        ? 'ISO 9001 quality verification & corrugated line at Ojitex'
                        : 'Dây chuyền kiểm định và sản xuất đạt chuẩn ISO 9001 tại Ojitex'
                    }
                    kicker="ISO 9001:2015 · JIS Testing"
                    caption={
                      isEn
                        ? 'End-to-end physical inspection from paper roll to finished carton'
                        : 'Quy trình kiểm định cơ lý đồng bộ từ giấy cuộn đầu vào đến thùng thành phẩm'
                    }
                    aspectClass="aspect-[16/10]"
                  />
                </div>
              </div>
            </section>

            {/* Alternating Band: Facility Certification Scope Matrix & JIS Testing Lab */}
            <section className="py-12 lg:py-16 bg-[#F4F6FA] border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                {/* Certification Scope Matrix by Facility */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="px-6 py-5 border-b border-slate-200">
                    <p className="text-xs font-semibold tracking-wide text-[#274E91]">
                      {isEn
                        ? 'Audit Scope Across 4 Clusters · 6 Affiliated Plants'
                        : 'Phạm vi chứng nhận theo từng cụm nhà máy'}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-1">
                      {isEn
                        ? 'Certification Coverage Matrix by Manufacturing Facility'
                        : 'Ma trận áp dụng tiêu chuẩn quốc tế tại hệ thống nhà máy Ojitex'}
                    </h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 bg-[#F4F6FA]">
                          <th className="px-6 py-3.5">
                            {isEn ? 'Manufacturing Facility' : 'Cơ sở sản xuất'}
                          </th>
                          <th className="px-6 py-3.5">{isEn ? 'Quality' : 'Chất lượng'}</th>
                          <th className="px-6 py-3.5">{isEn ? 'Environment' : 'Môi trường'}</th>
                          <th className="px-6 py-3.5">{isEn ? 'Ethical Trade' : 'Trách nhiệm XH'}</th>
                          <th className="px-6 py-3.5">{isEn ? 'Forestry Chain' : 'Nguồn giấy'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-sm">
                        {CERT_FACILITY_MATRIX.map((row) => (
                          <tr key={row.facilityVi} className="hover:bg-[#F4F6FA]/60 transition-colors">
                            <td className="px-6 py-4 font-semibold text-slate-900">
                              <div>{isEn ? row.facilityEn : row.facilityVi}</div>
                              <div className="text-xs font-normal text-slate-500 mt-0.5">
                                {isEn ? row.regionEn : row.regionVi}
                              </div>
                            </td>
                            <td className="px-6 py-4 font-mono text-xs font-semibold text-[#274E91] whitespace-nowrap">
                              {row.iso9001}
                            </td>
                            <td className="px-6 py-4 font-mono text-xs font-semibold text-[#2D6A4F] whitespace-nowrap">
                              {row.iso14001}
                            </td>
                            <td className="px-6 py-4 font-mono text-xs text-slate-700 whitespace-nowrap">
                              {row.smeta}
                            </td>
                            <td className="px-6 py-4 font-mono text-xs font-semibold text-[#2D6A4F] whitespace-nowrap">
                              {row.fscCoc}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* JIS/ASTM Quality Testing Table */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="px-6 py-5 border-b border-slate-200">
                    <p className="text-xs font-semibold tracking-wide text-[#274E91]">
                      {isEn ? 'Ojitex Physical Testing Laboratory' : 'Phòng thí nghiệm cơ lý Ojitex'}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-1">
                      {isEn
                        ? 'Pre-Shipment Quality Inspection Matrix (JIS / ASTM)'
                        : 'Danh mục kiểm định chất lượng xuất xưởng chuẩn JIS / ASTM'}
                    </h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 bg-[#F4F6FA]">
                          <th className="px-6 py-3.5">
                            {isEn ? 'Test Parameter' : 'Thông số kiểm định'}
                          </th>
                          <th className="px-6 py-3.5">
                            {isEn ? 'Test Standard' : 'Phương pháp chuẩn'}
                          </th>
                          <th className="px-6 py-3.5">
                            {isEn ? 'Quality Objective' : 'Mục tiêu đảm bảo'}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-sm">
                        {testingMatrix.map((row) => (
                          <tr key={row.parameter} className="hover:bg-[#F4F6FA]/60 transition-colors">
                            <td className="px-6 py-4 font-semibold text-slate-900 whitespace-nowrap">
                              {row.parameter}
                            </td>
                            <td className="px-6 py-4 font-mono text-xs text-[#274E91] tabular-nums whitespace-nowrap">
                              {row.standard}
                            </td>
                            <td className="px-6 py-4 text-slate-600 leading-relaxed">{row.purpose}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </div>

      {/* Bottom CTA Band */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0F172A] border border-slate-800 rounded-xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#9DB8E8] mb-1.5">
                {isEn ? 'Partner with Ojitex Vietnam' : 'Hợp tác cùng Ojitex Việt Nam'}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight text-balance">
                {isEn
                  ? 'Schedule a packing line audit or request a corporate capability dossier'
                  : 'Đặt lịch khảo sát dây chuyền hoặc yêu cầu hồ sơ năng lực nhà máy'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/lien-he"
                className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8]"
              >
                <span>{isEn ? 'Request a Quote' : 'Nhận báo giá ngay'}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/san-pham"
                className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8]"
              >
                {isEn ? 'Browse Products' : 'Xem danh mục sản phẩm'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
