import { PageHeader } from '../components/PageHeader';
import { NewsSection } from '../components/NewsSection';
import { useLanguage } from '../context/LanguageContext';

export function NewsPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <>
      <PageHeader
        kicker={isEn ? 'News & Events' : 'Tin tức & Sự kiện'}
        title={
          isEn
            ? 'Corporate initiatives, exhibitions & green commitments'
            : 'Hoạt động doanh nghiệp, triển lãm và cam kết môi trường xanh'
        }
        description={
          isEn
            ? 'Follow innovative packaging exhibitions, OAP safety briefings, tree-planting events, and company culture at Ojitex Vietnam.'
            : 'Cập nhật các chương trình hội thảo bao bì sáng tạo, cuộc họp an toàn OAP, lễ trồng cây và văn hóa doanh nghiệp tại Ojitex Việt Nam.'
        }
        breadcrumbs={[{ label: isEn ? 'News' : 'Tin tức' }]}
      />
      <NewsSection />
    </>
  );
}
