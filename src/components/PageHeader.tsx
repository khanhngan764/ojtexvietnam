import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHeader({ kicker, title, description, breadcrumbs }: PageHeaderProps) {
  const { language } = useLanguage();

  return (
    <section className="bg-white border-b border-slate-200 py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-5">
          <Link to="/" className="hover:text-[#274E91] transition-colors font-medium">
            {language === 'vi' ? 'Trang chủ' : 'Home'}
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-[#274E91] transition-colors font-medium">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-slate-900 font-semibold">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#274E91] mb-2">
            {kicker}
          </p>
          <h1
            className="font-display font-bold text-slate-900 tracking-tight leading-[1.15] text-balance"
            style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)' }}
          >
            {title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
