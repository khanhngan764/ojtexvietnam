import { PageHeader } from '../components/PageHeader';
import { AboutSection } from '../components/AboutSection';
import { HISTORY_MILESTONES } from '../data/ojitextData';
import { HISTORY_MILESTONES_EN } from '../data/bilingualData';
import { useLanguage } from '../context/LanguageContext';

export function AboutPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const milestones = isEn ? HISTORY_MILESTONES_EN : HISTORY_MILESTONES;

  return (
    <>
      <PageHeader
        kicker={isEn ? 'Corporate Profile' : 'Giới thiệu doanh nghiệp'}
        title={
          isEn
            ? 'Over 25 years creating Japanese-standard packaging value in Vietnam'
            : 'Hơn 25 năm kiến tạo giá trị bao bì chuẩn Nhật Bản tại Việt Nam'
        }
        description={
          isEn
            ? 'Ojitex (Vietnam) Co., Ltd. is part of Oji Holdings Corporation — uniting over 150 years of paper heritage with modern nationwide manufacturing.'
            : 'Công ty TNHH Ojitex (Việt Nam) trực thuộc Tập đoàn Oji Holdings — mang di sản hơn 150 năm ngành giấy kết hợp cùng mạng lưới sản xuất hiện đại từ Bắc vào Nam.'
        }
        breadcrumbs={[{ label: isEn ? 'About Us' : 'Giới thiệu' }]}
      />

      <AboutSection />

      {/* History Milestones Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wide text-[#274E91] mb-2">
              {isEn ? 'Growth Journey' : 'Hành trình phát triển'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              {isEn
                ? 'Key milestones in capacity scaling and green standards'
                : 'Các cột mốc mở rộng quy mô và chuẩn mực xanh'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((milestone) => (
              <div
                key={milestone.year}
                className="bg-[#F4F6FA] hover:bg-white border border-slate-200 hover:border-[#274E91]/40 hover:-translate-y-0.5 hover:shadow-sm rounded-xl p-6 flex flex-col justify-between transition-all duration-200"
              >
                <div>
                  <div className="font-mono text-2xl font-bold text-[#274E91] tabular-nums">
                    {milestone.year}
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 mt-3 tracking-tight">
                    {milestone.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
