import { useEffect, useState, KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_METRICS, HERO_SLIDES } from '../data/ojitextData';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../context/LanguageContext';

const SLIDE_DURATION_MS = 6000;

const EN_SLIDES: Record<
  string,
  {
    kicker: string;
    headline: string;
    description: string;
    ctaLabel: string;
    highlightStat: string;
    highlightDetail: string;
  }
> = {
  'slide-legacy-25': {
    kicker: 'INDUSTRIAL & EXPORT CORRUGATED PACKAGING SOLUTIONS',
    headline: 'Japanese-Standard Carton Packaging: Optimizing Protection & Supply Chain Costs',
    description:
      'Applying 6 structural design solution groups from Oji Holdings Group, meeting automated packing, heavy-duty compression, and export standards for FDI, electronics, and FMCG plants.',
    ctaLabel: 'Browse Product Catalog',
    highlightStat: '25 Years',
    highlightDetail: 'Green Legacy – Bright Future powering industrial supply chains in Vietnam since 2000',
  },
  'slide-headquarters': {
    kicker: 'OJITEX (VIETNAM) CO., LTD. · 100% JAPANESE INVESTMENT',
    headline: 'Large-Scale Manufacturing Network Guided by Japanese Kaizen & ISO Governance',
    description:
      'Headquartered in Bien Hoa II Industrial Park with plants across Binh Duong, Long Thanh, Central Vietnam, and Hai Phong for reliable Just-In-Time nationwide supply.',
    ctaLabel: 'Explore Plant Network',
    highlightStat: '4 Clusters · 6 Plants',
    highlightDetail: 'Nationwide supply coverage across North, Central & South Vietnam including United Packaging',
  },
  'slide-modern-plant': {
    kicker: 'ISO 9001 · ISO 14001 · SMETA SOCIAL COMPLIANCE',
    headline: 'Sustainable Corrugated Packaging Built for a Greener Supply Chain',
    description:
      'Modern production campuses integrating strict quality inspection, FSC-certified paperboard, water-based inks, and starch adhesives for environmentally responsible manufacturing.',
    ctaLabel: 'View Production Capacity',
    highlightStat: 'ISO & SMETA',
    highlightDetail: 'International quality, environmental & social accountability standards',
  },
};

const EN_METRICS = [
  { value: '2000', label: 'Year Ojitex was established in Vietnam' },
  { value: '150+ Years', label: 'Paper & packaging heritage from Oji Holdings' },
  { value: '8 Flute Types', label: 'A, AA, AB, B, C, CB, E, EB board grades' },
  { value: 'ISO & SMETA', label: 'Quality, environmental & audit certifications' },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const { language } = useLanguage();

  const baseSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];
  const enOverride = language === 'en' ? EN_SLIDES[baseSlide.id] : undefined;
  const currentSlide = enOverride
    ? { ...baseSlide, ...enOverride }
    : baseSlide.id === 'slide-headquarters'
      ? { ...baseSlide, highlightStat: '4 Cụm · 6 Nhà máy' }
      : baseSlide;
  const metrics = language === 'en' ? EN_METRICS : HERO_METRICS;
  const totalSlides = HERO_SLIDES.length;

  useEffect(() => {
    if (!isPlaying || isHovering) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isPlaying, isHovering, totalSlides, activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section id="trang-chu" className="bg-white border-b border-slate-200">
      {/* Full-Width Hero Carousel Stage with Overlaid Content */}
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        role="region"
        aria-roledescription="carousel"
        aria-label={language === 'vi' ? 'Trình chiếu nổi bật Ojitex Việt Nam' : 'Ojitex Vietnam Highlights'}
        className="group relative w-full min-h-[480px] sm:min-h-[520px] lg:aspect-[125/54] bg-[#0F172A] overflow-hidden flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#274E91]"
      >
        {/* Animated Background Visual Layer */}
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <ResilientImage
              src={currentSlide.image}
              alt={currentSlide.imageAlt}
              fallbackLabel={currentSlide.headline}
              className="w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
            />
            {/* Directional Left-to-Right Navy Scrim: AAA legibility on left, crystal-clear photo on right */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,23,46,0.92)_0%,rgba(15,31,61,0.78)_34%,rgba(15,31,61,0.38)_58%,rgba(15,31,61,0.06)_80%,rgba(15,31,61,0)_100%)]"
            />
            {/* Minimal bottom edge fade strictly for dot indicator contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/45 to-transparent"
            />
          </motion.div>
        </AnimatePresence>

        {/* Top Bar inside Stage: Domain signature + Playback Controls */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <span className="font-mono text-xs font-medium text-[#9DB8E8] tracking-wide drop-shadow-xs">
            OJI HOLDINGS · ojitex.com.vn
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Tạm dừng trình chiếu' : 'Tiếp tục trình chiếu'}
              className="w-10 h-10 rounded-lg bg-slate-950/45 hover:bg-slate-950/70 backdrop-blur-xs border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8]"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Slide trước"
              className="w-10 h-10 rounded-lg bg-slate-950/45 hover:bg-slate-950/70 backdrop-blur-xs border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Slide tiếp theo"
              className="w-10 h-10 rounded-lg bg-slate-950/45 hover:bg-slate-950/70 backdrop-blur-xs border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Foreground Content Overlaid on Image */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentSlide.id}-${language}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-3.5">
                  <span className="inline-block px-3 py-1 rounded-md bg-[#274E91] text-white text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
                    {currentSlide.kicker}
                  </span>
                </div>

                <h1
                  className="font-display font-bold text-white tracking-tight leading-[1.15] text-balance max-w-3xl"
                  style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.15rem)' }}
                >
                  {currentSlide.headline}
                </h1>

                <p className="mt-4 text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl">
                  {currentSlide.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    to={currentSlide.targetPath}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:ring-[#9DB8E8]"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Quiet Contextual Highlight in Bottom Right */}
          <div className="hidden lg:flex lg:col-span-4 justify-end">
            <div className="bg-slate-950/75 backdrop-blur-md border border-white/15 rounded-xl p-5 max-w-xs w-full shadow-lg">
              <div className="font-display text-2xl font-bold text-white tabular-nums">
                {currentSlide.highlightStat}
              </div>
              <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">
                {currentSlide.highlightDetail}
              </p>
            </div>
          </div>
        </div>

        {/* Minimal Dot Indicators (No Text Labels) */}
        <div
          className="relative z-10 pb-5 pt-1 flex items-center justify-center gap-1.5"
          role="tablist"
          aria-label="Chọn slide trình chiếu"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Chuyển tới slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className="p-2 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8] rounded-full"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-8 bg-[#9DB8E8]'
                      : 'w-2.5 bg-white/40 hover:bg-white/75'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-width 4-column KPI strip below hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {metrics.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums tracking-tight">
                {item.value}
              </div>
              <div className="text-sm text-slate-600">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
