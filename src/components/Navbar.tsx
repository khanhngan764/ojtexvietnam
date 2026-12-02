import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Check, ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ABOUT_SUBMENUS } from '../data/aboutMenuData';
import { OjitexMark } from './OjitexMark';

const SECONDARY_NAV_LINKS = [
  { to: '/san-pham', labelVi: 'Sản phẩm & Giải pháp', labelEn: 'Products & Solutions' },
  { to: '/nang-luc-nha-may', labelVi: 'Năng lực nhà máy', labelEn: 'Factory Capacity' },
  { to: '/mang-luoi-chi-nhanh', labelVi: 'Mạng lưới chi nhánh', labelEn: 'Branch Network' },
  { to: '/tin-tuc', labelVi: 'Tin tức', labelEn: 'News' },
  { to: '/lien-he', labelVi: 'Liên hệ', labelEn: 'Contact' },
];

function VietnamFlagIcon({ className = 'w-5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      aria-hidden="true"
      className={`${className} overflow-hidden rounded-[2px] ring-1 ring-slate-900/15 shrink-0`}
    >
      <rect width="24" height="16" fill="#DA251D" />
      <polygon
        points="12,3.4 13.18,6.92 16.88,6.92 13.89,9.08 15.03,12.6 12,10.43 8.97,12.6 10.11,9.08 7.12,6.92 10.82,6.92"
        fill="#FFCD00"
      />
    </svg>
  );
}

function UkFlagIcon({ className = 'w-5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      aria-hidden="true"
      className={`${className} overflow-hidden rounded-[2px] ring-1 ring-slate-900/15 shrink-0`}
    >
      <rect width="24" height="16" fill="#012169" />
      <path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M12,0 V16 M0,8 H24" stroke="#FFFFFF" strokeWidth="5.2" />
      <path d="M12,0 V16 M0,8 H24" stroke="#C8102E" strokeWidth="3" />
    </svg>
  );
}

function LanguageDropdown({
  language,
  onSelect,
  direction = 'down',
}: {
  language: 'vi' | 'en';
  onSelect: (lang: 'vi' | 'en') => void;
  direction?: 'down' | 'up';
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isVi = language === 'vi';

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const options: Array<{ code: 'vi' | 'en'; label: string }> = [
    { code: 'vi', label: 'Tiếng Việt' },
    { code: 'en', label: 'English' },
  ];

  const triggerLabel = isVi
    ? 'Ngôn ngữ: Tiếng Việt — Chọn ngôn ngữ'
    : 'Language: English — Select language';

  return (
    <div ref={containerRef} className="relative inline-flex shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={triggerLabel}
        title={triggerLabel}
        className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] ${
          open
            ? 'border-[#274E91]/50 bg-white shadow-2xs'
            : 'border-slate-200 bg-slate-50/90 hover:bg-white hover:border-[#274E91]/40'
        }`}
      >
        {isVi ? (
          <VietnamFlagIcon className="w-5 h-3.5" />
        ) : (
          <UkFlagIcon className="w-5 h-3.5" />
        )}
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? 'rotate-180 text-[#142E5C]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={isVi ? 'Chọn ngôn ngữ' : 'Select language'}
          className={`ojx-fade-in absolute z-50 w-40 ${
            direction === 'down'
              ? 'right-0 top-full pt-2'
              : 'left-0 bottom-full pb-2'
          }`}
        >
          <div className="bg-white border border-slate-200 rounded-xl shadow-lg shadow-slate-900/10 p-1.5 space-y-0.5">
            {options.map((opt) => {
              const selected = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  onClick={() => {
                    onSelect(opt.code);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-[13px] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] ${
                    selected
                      ? 'bg-[#EEF4FC] text-[#142E5C] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#142E5C]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    {opt.code === 'vi' ? (
                      <VietnamFlagIcon className="w-5 h-3.5" />
                    ) : (
                      <UkFlagIcon className="w-5 h-3.5" />
                    )}
                    <span>{opt.label}</span>
                  </span>
                  {selected && (
                    <Check className="w-3.5 h-3.5 text-[#274E91] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { language, setLanguage } = useLanguage();

  const isAboutRouteActive =
    pathname === '/gioi-thieu' ||
    ABOUT_SUBMENUS.some((item) => item.path === pathname);

  useEffect(() => {
    setAboutMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAboutMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAboutMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const openDropdown = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setAboutMenuOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setAboutMenuOpen(false);
    }, 120);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 xl:gap-6">
        {/* Zone 1: Brand Emblem + Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group relative py-1 inline-flex items-center gap-2 xl:gap-2.5 font-display text-[15px] xl:text-[17px] font-bold tracking-tight text-slate-900 hover:text-[#B58124] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
        >
          <OjitexMark className="w-6 h-6 xl:w-7 xl:h-7 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <span>Ojitex (Việt Nam) Co., Ltd.</span>
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#B58124] scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center"
          />
        </Link>

        {/* Zone 2: Single-line B2B navigation with About Dropdown & center-outward hover underline */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-3 xl:gap-5 text-xs xl:text-sm font-medium text-slate-700"
        >
          {/* Giới thiệu Dropdown Menu */}
          <div
            ref={dropdownRef}
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
            className="relative flex items-center"
          >
            <div className="flex items-center gap-0.5">
              <Link
                to="/gioi-thieu-chung.html"
                onClick={() => setAboutMenuOpen(false)}
                className="group relative py-2 px-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
              >
                <span
                  className={`inline-block transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[1px] group-hover:[text-shadow:0_0_0.45px_currentColor] ${
                    isAboutRouteActive || aboutMenuOpen
                      ? 'text-[#142E5C] font-semibold'
                      : 'text-slate-700 group-hover:text-[#142E5C]'
                  }`}
                >
                  {language === 'vi' ? 'Giới thiệu' : 'About Us'}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0.5 h-[2px] rounded-full bg-[#142E5C] shadow-[0_1px_6px_rgba(20,46,92,0.35)] origin-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isAboutRouteActive || aboutMenuOpen
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100'
                  }`}
                />
              </Link>
              <button
                type="button"
                aria-expanded={aboutMenuOpen}
                aria-haspopup="menu"
                aria-label={language === 'vi' ? 'Mở menu con Giới thiệu' : 'Toggle About Us submenu'}
                onClick={() => setAboutMenuOpen((prev) => !prev)}
                className={`p-1 rounded transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] ${
                  isAboutRouteActive || aboutMenuOpen
                    ? 'text-[#142E5C]'
                    : 'text-slate-500 hover:text-[#142E5C]'
                }`}
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    aboutMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {/* Dropdown Panel with 5 .html Submenu Links */}
            {aboutMenuOpen && (
              <div
                role="menu"
                aria-label={language === 'vi' ? 'Menu con Giới thiệu' : 'About Us Submenu'}
                className="ojx-fade-in absolute left-0 top-full pt-2 w-60 z-50"
              >
                <div className="bg-white border border-slate-200 rounded-xl shadow-lg shadow-slate-900/10 py-1.5 px-1.5">
                  {ABOUT_SUBMENUS.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                      <Link
                        key={item.key}
                        to={item.path}
                        role="menuitem"
                        onClick={() => setAboutMenuOpen(false)}
                        className={`block px-3 py-2.5 rounded-lg text-[13px] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] ${
                          isActive
                            ? 'bg-[#EEF4FC] text-[#142E5C] font-semibold'
                            : 'text-slate-700 hover:bg-[#EEF4FC]/70 hover:text-[#142E5C] hover:font-semibold hover:translate-x-0.5'
                        }`}
                      >
                        {language === 'vi' ? item.labelVi : item.labelEn}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {SECONDARY_NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className="group relative py-2 px-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`inline-block transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[1px] group-hover:[text-shadow:0_0_0.45px_currentColor] ${
                      isActive
                        ? 'text-[#142E5C] font-semibold'
                        : 'text-slate-700 group-hover:text-[#142E5C]'
                    }`}
                  >
                    {language === 'vi' ? link.labelVi : link.labelEn}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0.5 h-[2px] rounded-full bg-[#142E5C] shadow-[0_1px_6px_rgba(20,46,92,0.35)] origin-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language Dropdown + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden lg:inline-flex">
            <LanguageDropdown
              language={language}
              onSelect={setLanguage}
              direction="down"
            />
          </div>

          <button
            type="button"
            onClick={() => navigate('/lien-he')}
            className="hidden lg:inline-flex items-center justify-center px-3.5 xl:px-4 py-2 text-[13px] xl:text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] hover:shadow-[0_4px_12px_rgba(39,78,145,0.22)] active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#274E91]"
          >
            {language === 'vi' ? 'Nhận báo giá' : 'Request Quote'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-[#274E91] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          <NavLink
            to="/"
            end
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-[#274E91]/10 text-[#142E5C] font-semibold'
                  : 'text-slate-700 hover:bg-[#EEF4FC]/80 hover:text-[#142E5C] hover:font-semibold hover:translate-x-1'
              }`
            }
          >
            {language === 'vi' ? 'Trang chủ' : 'Home'}
          </NavLink>

          {/* Mobile Accordion for Giới thiệu + 5 HTML submenus */}
          <div>
            <button
              type="button"
              onClick={() => setMobileAboutOpen((prev) => !prev)}
              aria-expanded={mobileAboutOpen}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer ${
                isAboutRouteActive
                  ? 'bg-[#274E91]/10 text-[#142E5C] font-semibold'
                  : 'text-slate-700 hover:bg-[#EEF4FC]/80 hover:text-[#142E5C] hover:font-semibold'
              }`}
            >
              <span>{language === 'vi' ? 'Giới thiệu' : 'About Us'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  mobileAboutOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {mobileAboutOpen && (
              <div className="mt-1 ml-3 pl-3 border-l border-slate-200 space-y-1">
                {ABOUT_SUBMENUS.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Link
                      key={item.key}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-3 py-2 rounded-lg text-xs sm:text-sm transition-all duration-150 ${
                        isActive
                          ? 'bg-[#EEF4FC] text-[#142E5C] font-semibold'
                          : 'text-slate-600 hover:bg-[#EEF4FC]/80 hover:text-[#142E5C] hover:font-semibold hover:translate-x-1'
                      }`}
                    >
                      {language === 'vi' ? item.labelVi : item.labelEn}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {SECONDARY_NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-[#274E91]/10 text-[#142E5C] font-semibold'
                    : 'text-slate-700 hover:bg-[#EEF4FC]/80 hover:text-[#142E5C] hover:font-semibold hover:translate-x-1'
                }`
              }
            >
              {language === 'vi' ? link.labelVi : link.labelEn}
            </NavLink>
          ))}

          <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between gap-3">
            <LanguageDropdown
              language={language}
              onSelect={setLanguage}
              direction="up"
            />

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigate('/lien-he');
              }}
              className="flex-1 py-2.5 px-4 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-colors cursor-pointer"
            >
              {language === 'vi' ? 'Nhận báo giá' : 'Request Quote'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
