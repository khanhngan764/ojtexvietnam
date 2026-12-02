import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import { NEWS_CATEGORY_EN, localizeNewsArticle } from '../data/bilingualData';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';

export function NewsDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { news } = useSiteData();
  const { language } = useLanguage();
  const isEn = language === 'en';

  const rawArticle = news.find((a) => a.id === id);

  if (!rawArticle) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          {isEn ? 'Article not found' : 'Không tìm thấy bài viết'}
        </h1>
        <p className="text-sm text-slate-600 mt-2">
          {isEn
            ? 'The article you are looking for does not exist or has been moved.'
            : 'Bài viết bạn đang tìm kiếm không tồn tại hoặc đã được chuyển chuyên mục.'}
        </p>
        <Link
          to="/tin-tuc"
          className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEn ? 'Back to News' : 'Quay lại chuyên mục Tin tức'}</span>
        </Link>
      </div>
    );
  }

  const article = localizeNewsArticle(rawArticle, language);
  const categoryLabel = isEn ? NEWS_CATEGORY_EN[article.category] : article.category;

  const relatedArticles = news
    .filter((a) => a.id !== article.id)
    .map((a) => localizeNewsArticle(a, language));

  return (
    <>
      <PageHeader
        kicker={`${categoryLabel} · ${article.date} · ${article.readTime}`}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: isEn ? 'News' : 'Tin tức', to: '/tin-tuc' },
          { label: categoryLabel },
        ]}
      />

      <article className="py-12 lg:py-16 bg-[#F4F6FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden p-6 sm:p-10">
            {article.image && (
              <div className="ojx-img-glare group relative aspect-[16/9] rounded-lg overflow-hidden border border-slate-200 mb-8">
                <ResilientImage
                  src={article.image}
                  alt={article.title}
                  fallbackLabel={article.title}
                  className="w-full h-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <span aria-hidden="true" className="ojx-sheen" />
              </div>
            )}

            <div className="space-y-5 text-base text-slate-700 leading-relaxed max-w-3xl">
              {article.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/tin-tuc"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{isEn ? 'Back to news list' : 'Quay lại danh sách tin tức'}</span>
              </Link>

              <Link
                to="/lien-he"
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] rounded-lg transition-colors"
              >
                {isEn ? 'Partner with Ojitex' : 'Liên hệ hợp tác với Ojitex'}
              </Link>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-12">
            <h2 className="font-display text-xl font-bold text-slate-900 mb-5">
              {isEn ? 'More News from Ojitex Vietnam' : 'Tin tức khác từ Ojitex Việt Nam'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedArticles.map((item) => (
                <Link
                  key={item.id}
                  to={`/tin-tuc/${item.id}`}
                  className="bg-white border border-slate-200 hover:border-[#274E91]/40 rounded-xl p-5 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="text-xs text-slate-500">
                      <span
                        className={`font-semibold ${
                          item.category === 'Phát triển bền vững'
                            ? 'text-[#2D6A4F]'
                            : 'text-[#274E91]'
                        }`}
                      >
                        {isEn ? NEWS_CATEGORY_EN[item.category] : item.category}
                      </span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">{item.date}</span>
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 mt-2">
                      {item.title}
                    </h3>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#274E91]">
                    <span>{isEn ? 'Read article' : 'Đọc bài viết'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
