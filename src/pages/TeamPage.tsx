import { PageHeader } from '../components/PageHeader';
import { TeamSection } from '../components/TeamSection';
import { useLanguage } from '../context/LanguageContext';

interface TeamPageProps {
  initialView?: 'leadership' | 'branches';
  pageKicker?: string;
  pageTitle?: string;
  breadcrumbLabel?: string;
}

export function TeamPage({
  initialView = 'leadership',
  pageKicker,
  pageTitle,
  breadcrumbLabel,
}: TeamPageProps) {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const kicker =
    pageKicker ?? (isEn ? 'Specialists & Plant Network' : 'Thành viên & Hệ thống nhà máy');
  const title =
    pageTitle ??
    (isEn
      ? 'Japan–Vietnam Engineering Teams & Nationwide Production Network'
      : 'Đội ngũ chuyên gia Nhật – Việt và mạng lưới sản xuất toàn quốc');
  const crumb = breadcrumbLabel ?? (isEn ? 'Team & Network' : 'Thành viên');
  const description = isEn
    ? 'Combining Japanese Kaizen shop-floor discipline with synchronized capacity across Bien Hoa II, Long Thanh, Binh Duong, Central Vietnam, and Hai Phong.'
    : 'Kết hợp kỷ luật vận hành Kaizen cùng năng lực sản xuất đồng bộ tại Biên Hòa II, Long Thành, Bình Dương, Miền Trung và Hải Phòng.';

  return (
    <>
      <PageHeader
        kicker={kicker}
        title={title}
        description={description}
        breadcrumbs={[{ label: crumb }]}
      />
      <TeamSection initialView={initialView} />
    </>
  );
}
