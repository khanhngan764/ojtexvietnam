import { useState } from 'react';
import { ABOUT_TABS, CORE_VALUES } from '../data/ojitextData';
import { ABOUT_TABS_EN, CORE_VALUES_EN } from '../data/bilingualData';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const [activeTabId, setActiveTabId] = useState(ABOUT_TABS[0].id);
  const { language } = useLanguage();
  const isEn = language === 'en';

  const tabs = isEn ? ABOUT_TABS_EN : ABOUT_TABS;
  const currentTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];
  const coreValues = isEn ? CORE_VALUES_EN : CORE_VALUES;

  return (
    <section id="gioi-thieu" className="py-12 lg:py-20 bg-[#F4F6FA] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#274E91] mb-2">
              {isEn ? 'Corporate Profile' : 'Giới thiệu doanh nghiệp'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight text-balance">
              {isEn
                ? 'Japanese packaging craftsmanship partnering with Vietnam industry'
                : 'Kỹ nghệ bao bì Nhật Bản gắn kết cùng công nghiệp Việt Nam'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={isEn ? 'Ojitex Corporate Information' : 'Thông tin giới thiệu Ojitex'}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start lg:self-auto"
          >
            {tabs.map((tab) => {
              const active = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="ojx-img-glare group relative lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 min-h-[280px] lg:min-h-[420px]">
            <ResilientImage
              src="/src/assets/images/about_oji_craftsmanship_1796010687569.jpg"
              alt={
                isEn
                  ? 'Kraft paper samples, corrugated flute geometry, and structural die-cut engineering at Ojitex Vietnam'
                  : 'Mẫu vật liệu giấy Kraft, kết cấu sóng carton và thiết kế bế khuôn tại phòng kỹ thuật Ojitex Việt Nam'
              }
              fallbackLabel="Ojitex Packaging R&D"
              className="w-full h-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
            <span aria-hidden="true" className="ojx-sheen" />
          </div>

          <div
            key={`${currentTab.id}-${language}`}
            role="tabpanel"
            className="ojx-fade-in lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10"
          >
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight text-balance">
                {currentTab.heading}
              </h3>

              <div className="mt-4 space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {currentTab.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
                <span className="font-semibold text-slate-800">
                  {isEn ? 'Core Values:' : 'Giá trị cốt lõi:'}
                </span>
                {coreValues.map((val, i) => (
                  <span key={val} className="inline-flex items-center gap-3">
                    <span
                      className={
                        currentTab.id === 'sustainability' && i === 3
                          ? 'text-[#2D6A4F] font-semibold'
                          : 'text-[#274E91] font-semibold'
                      }
                    >
                      {val}
                    </span>
                    {i < coreValues.length - 1 && <span aria-hidden="true">·</span>}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 space-y-5">
              {currentTab.capabilities.map((cap) => (
                <div
                  key={cap.index}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-2.5">
                    <span
                      className={`font-mono text-xs font-medium tabular-nums shrink-0 ${
                        currentTab.id === 'sustainability' ? 'text-[#2D6A4F]' : 'text-[#274E91]'
                      }`}
                    >
                      {cap.index}
                    </span>
                    <span className="font-display text-sm sm:text-base font-semibold text-slate-900">
                      {cap.title}
                    </span>
                  </div>
                  <p className="sm:col-span-7 text-sm text-slate-600 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
