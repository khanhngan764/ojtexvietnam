import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INNOVATIVE_SOLUTIONS } from '../data/ojitextData';
import { SOLUTIONS_EN } from '../data/bilingualData';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

export function SolutionsShowcase() {
  const [selectedId, setSelectedId] = useState(INNOVATIVE_SOLUTIONS[0].id);
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isEn = language === 'en';

  const activeSolution =
    INNOVATIVE_SOLUTIONS.find((s) => s.id === selectedId) ?? INNOVATIVE_SOLUTIONS[0];
  const activeEn = SOLUTIONS_EN[activeSolution.id];

  const activeTitle = isEn && activeEn ? activeEn.title : activeSolution.vietnameseTitle;
  const activeSummary = isEn && activeEn ? activeEn.summary : activeSolution.summary;
  const activeMetric = isEn && activeEn ? activeEn.benefitMetric : activeSolution.benefitMetric;
  const activeIndustries = isEn && activeEn ? activeEn.industries : activeSolution.industries;
  const activeStructureNote =
    isEn && activeEn ? activeEn.structureNote : activeSolution.structureNote;

  const handleRequestSolution = () => {
    const label = `${activeSolution.englishName} (${activeTitle})`;
    navigate(`/lien-he?product=${encodeURIComponent(label)}`);
  };

  return (
    <section id="giai-phap" className="py-16 lg:py-20 bg-[#F4F6FA] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#274E91] mb-2">
              {isEn
                ? 'Proprietary Packaging Engineering from Oji Holdings'
                : 'Công nghệ đóng gói độc quyền từ Tập đoàn Oji Holdings'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight text-balance">
              {isEn
                ? '6 structural standards optimizing cost, display & automated packing'
                : '6 chuẩn mực tối ưu chi phí, trưng bày và đóng gói chuyên nghiệp'}
            </h2>
          </div>

          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            {isEn
              ? 'Select each solution group to inspect real-world structural applications tailored to your production and retail lines.'
              : 'Chọn từng nhóm giải pháp để xem cấu trúc ứng dụng thực tế cho dây chuyền sản xuất và bán lẻ của doanh nghiệp bạn.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 6 Interactive Solution Selectors (Clean hairline borders, zero stripe clutter) */}
          <div
            role="tablist"
            aria-label={
              isEn ? 'List of 6 packaging solutions' : 'Danh sách 6 nhóm giải pháp bao bì'
            }
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5"
          >
            {INNOVATIVE_SOLUTIONS.map((item) => {
              const isActive = item.id === activeSolution.id;
              const enItem = SOLUTIONS_EN[item.id];
              const subTitle = isEn && enItem ? enItem.title : item.vietnameseTitle;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedId(item.id)}
                  className={`group text-left px-4 py-3.5 rounded-xl border transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] ${
                    isActive
                      ? 'bg-white border-[#274E91] shadow-sm ring-1 ring-[#274E91]/20'
                      : 'bg-white/80 hover:bg-white border-slate-200 hover:border-[#274E91]/40 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-2.5 min-w-0">
                      <span className="font-mono text-xs font-semibold text-[#274E91] tabular-nums shrink-0">
                        {item.code}.
                      </span>
                      <span className="font-display text-base font-bold text-slate-900 truncate">
                        {item.englishName}
                      </span>
                    </div>
                    <span
                      className={`text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        isActive ? 'text-[#274E91] font-semibold' : 'text-slate-500 group-hover:text-slate-800'
                      }`}
                    >
                      {isActive ? (isEn ? 'Active' : 'Đang xem') : isEn ? 'Details' : 'Chi tiết'}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1 truncate">{subTitle}</p>
                </button>
              );
            })}
          </div>

          {/* Right: Active Solution Preview Panel */}
          <div
            key={`${activeSolution.id}-${language}`}
            role="tabpanel"
            className="ojx-fade-in lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col shadow-xs"
          >
            <div className="ojx-img-glare group aspect-[16/9] bg-slate-100 border-b border-slate-200 overflow-hidden relative">
              <ResilientImage
                src={activeSolution.image}
                alt={`${activeSolution.englishName} — ${activeTitle}`}
                fallbackLabel={activeSolution.englishName}
                className="w-full h-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              />
              <span aria-hidden="true" className="ojx-sheen" />
              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-slate-950/95 via-slate-950/75 to-slate-950/15 p-6 pt-16">
                <p className="text-xs font-semibold text-[#9DB8E8] drop-shadow-xs">
                  {isEn ? 'Solution' : 'Giải pháp'} {activeSolution.code} · {activeSolution.englishName}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1 drop-shadow-xs">
                  {activeTitle}
                </h3>
              </div>
            </div>

            <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeSummary}
                </p>

                <dl className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-[#F4F6FA]">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                    <dt className="text-xs font-semibold text-slate-500">
                      {isEn ? 'Measured Impact' : 'Hiệu quả thực tế'}
                    </dt>
                    <dd className="sm:col-span-2 text-sm font-semibold text-[#274E91]">
                      {activeMetric}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                    <dt className="text-xs font-semibold text-slate-500">
                      {isEn ? 'Target Sectors' : 'Ngành phù hợp'}
                    </dt>
                    <dd className="sm:col-span-2 text-sm text-slate-900">
                      {activeIndustries}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                    <dt className="text-xs font-semibold text-slate-500">
                      {isEn ? 'Engineering Note' : 'Đặc điểm kỹ thuật'}
                    </dt>
                    <dd className="sm:col-span-2 text-sm text-slate-700">
                      {activeStructureNote}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-slate-500">
                  {isEn
                    ? 'Complimentary structural design consultation at Ojitex R&D'
                    : 'Tư vấn thiết kế kết cấu miễn phí tại phòng R&D Ojitex'}
                </span>
                <button
                  type="button"
                  onClick={handleRequestSolution}
                  className="group/btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#274E91]"
                >
                  <span>{isEn ? 'Consult on This Solution' : 'Đặt tư vấn giải pháp này'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
