import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { type NewsArticle } from '../data/ojitextData';
import { NEWS_CATEGORY_EN, localizeNewsArticle } from '../data/bilingualData';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

const NEWS_CATEGORIES: Array<'Tất cả' | NewsArticle['category']> = [
  'Tất cả',
  'Sự kiện & Triển lãm',
  'Phát triển bền vững',
  'Văn hóa doanh nghiệp',
];

export function NewsSection() {
  const { news } = useSiteData();
  const { language } = useLanguage();
  const isEn = language === 'en';

  const [selectedCategory, setSelectedCategory] = useState<'Tất cả' | NewsArticle['category']>('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');

  const localizedNews = news.map((a) => localizeNewsArticle(a, language));
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredArticles = localizedNews.filter((item) => {
    const matchCategory = selectedCategory === 'Tất cả' || item.category === selectedCategory;
    const matchSearch =
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.excerpt.toLowerCase().includes(normalizedQuery);
    return matchCategory && matchSearch;
  });

  const leadArticle = filteredArticles[0];
  const secondaryArticles = filteredArticles.slice(1);

  return (
    <section id="tin-tuc" className="py-12 lg:py-20 bg-[#F4F6FA] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter & Search Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="group"
            aria-label={isEn ? 'Filter news' : 'Lọc tin tức'}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-xl"
          >
            {NEWS_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const label =
                category === 'Tất cả'
                  ? isEn
                    ? 'All'
                    : 'Tất cả'
                  : isEn
                    ? NEWS_CATEGORY_EN[category]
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
              placeholder={isEn ? 'Search articles, events...' : 'Tìm bài viết, sự kiện...'}
              aria-label={isEn ? 'Search news' : 'Tìm kiếm tin tức'}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-300 bg-slate-50/70 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#274E91] focus:bg-white"
            />
          </div>
        </div>

        {/* Editorial News Grid */}
        {!leadArticle ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <p className="font-display text-lg font-bold text-slate-900">
              {isEn ? 'No matching articles found' : 'Không tìm thấy bài viết phù hợp'}
            </p>
            <p className="text-sm text-slate-600 mt-2">
              {isEn
                ? 'Please try a different keyword or select all news categories.'
                : 'Vui lòng thử từ khóa khác hoặc chọn xem tất cả chuyên mục tin tức.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Tất cả');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-colors cursor-pointer"
            >
              {isEn ? 'View all articles' : 'Xem tất cả tin tức'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Lead Story */}
            <article className="group lg:col-span-7 flex flex-col bg-white border border-slate-200 hover:border-[#274E91]/40 hover:shadow-md rounded-xl overflow-hidden transition-all duration-300">
              {leadArticle.image && (
                <Link
                  to={`/tin-tuc/${leadArticle.id}`}
                  className="ojx-img-glare group/img relative block aspect-[16/9] bg-slate-100 border-b border-slate-200 overflow-hidden"
                >
                  <ResilientImage
                    src={leadArticle.image}
                    alt={leadArticle.title}
                    fallbackLabel={leadArticle.title}
                    className="w-full h-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-[1.06]"
                  />
                  <span aria-hidden="true" className="ojx-sheen" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />
                </Link>
              )}

              <div className="flex-1 flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span
                      className={`font-semibold ${
                        leadArticle.category === 'Phát triển bền vững'
                          ? 'text-[#2D6A4F]'
                          : 'text-[#274E91]'
                      }`}
                    >
                      {isEn ? NEWS_CATEGORY_EN[leadArticle.category] : leadArticle.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{leadArticle.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.readTime}</span>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-3 tracking-tight text-balance">
                    <Link
                      to={`/tin-tuc/${leadArticle.id}`}
                      className="hover:text-[#274E91] transition-colors"
                    >
                      {leadArticle.title}
                    </Link>
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                    {leadArticle.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    to={`/tin-tuc/${leadArticle.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#274E91] hover:text-[#1E3D73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
                  >
                    <span>{isEn ? 'Read full article' : 'Đọc bài viết chi tiết'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Secondary Editorial List */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              {secondaryArticles.length > 0 ? (
                secondaryArticles.map((article) => (
                  <article
                    key={article.id}
                    className="flex-1 bg-white hover:border-[#274E91]/40 hover:-translate-y-0.5 hover:shadow-sm border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-all duration-200"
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
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>

                      <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 mt-2 tracking-tight">
                        <Link
                          to={`/tin-tuc/${article.id}`}
                          className="hover:text-[#274E91] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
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
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-900 hover:text-[#274E91] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
                      >
                        <span>{isEn ? 'View details' : 'Xem chi tiết'}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                ))
              ) : (
                <div className="flex-1 bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-center items-start">
                  <p className="text-sm font-semibold text-slate-900">
                    {isEn
                      ? `Showing featured story in "${
                          selectedCategory === 'Tất cả' ? 'All' : NEWS_CATEGORY_EN[selectedCategory]
                        }".`
                      : `Đang hiển thị tin tiêu điểm trong chuyên mục "${selectedCategory}".`}
                  </p>
                  <p className="text-sm text-slate-600 mt-2">
                    {isEn
                      ? 'Select "All" to browse all exhibitions, environmental programs, and corporate culture updates from Ojitex Vietnam.'
                      : 'Chọn "Tất cả" để xem đầy đủ bản tin triển lãm, hoạt động môi trường và văn hóa doanh nghiệp của Ojitex Việt Nam.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('Tất cả')}
                    className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-colors cursor-pointer"
                  >
                    {isEn ? 'Show all news' : 'Xem tất cả tin tức'}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
