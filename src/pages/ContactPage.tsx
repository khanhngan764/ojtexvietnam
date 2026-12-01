import { PageHeader } from '../components/PageHeader';
import { ContactSection } from '../components/ContactSection';
import { useLanguage } from '../context/LanguageContext';

export function ContactPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <>
      <PageHeader
        kicker={isEn ? 'Contact & Technical Desk' : 'Liên hệ & Tư vấn kỹ thuật'}
        title={
          isEn
            ? 'Connect directly with your nearest Ojitex Vietnam facility'
            : 'Kết nối trực tiếp với chi nhánh Ojitex Việt Nam gần nhất'
        }
        description={
          isEn
            ? 'Select your regional servicing plant for rapid quotation, packing line inspection, or 24-hour physical carton sample preparation.'
            : 'Chọn khu vực phụ trách để nhận báo giá nhanh, đặt lịch khảo sát dây chuyền đóng gói hoặc yêu cầu ra mẫu thử thùng carton trong 24 giờ.'
        }
        breadcrumbs={[{ label: isEn ? 'Contact' : 'Liên hệ' }]}
      />
      <ContactSection />
    </>
  );
}
