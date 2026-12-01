import { PageHeader } from '../components/PageHeader';
import { ProductsSection } from '../components/ProductsSection';
import { useLanguage } from '../context/LanguageContext';

export function ProductsPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <>
      <PageHeader
        kicker={isEn ? 'Product Catalog' : 'Danh mục sản phẩm'}
        title={
          isEn
            ? 'Corrugated Carton Systems & Technical Sheets (A–EB)'
            : 'Hệ thống bao bì carton và tấm sóng kỹ thuật A–EB'
        }
        description={
          isEn
            ? 'Explore high-definition Flexo RSC cartons, automated Wrap Around blanks, Easy Display retail packaging, and plastic-free fiber solutions.'
            : 'Khám phá đầy đủ các dòng thùng đối khẩu in công nghệ cao RSC, thùng ôm sát Wrap Around Carton, giải pháp trưng bày Easy Display và vật liệu đóng gói bền vững.'
        }
        breadcrumbs={[{ label: isEn ? 'Products' : 'Sản phẩm' }]}
      />
      <ProductsSection />
    </>
  );
}
