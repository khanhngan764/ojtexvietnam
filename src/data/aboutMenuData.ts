export type AboutSubPageKey =
  | 'overview'
  | 'history'
  | 'mission-vision'
  | 'core-values'
  | 'certifications';

export interface AboutSubMenuItem {
  key: AboutSubPageKey;
  path: string;
  labelVi: string;
  labelEn: string;
  documentTitle: string;
}

export const ABOUT_SUBMENUS: AboutSubMenuItem[] = [
  {
    key: 'overview',
    path: '/gioi-thieu-chung.html',
    labelVi: 'Giới thiệu chung',
    labelEn: 'Company Overview',
    documentTitle: 'Giới thiệu chung — Ojitex Việt Nam | Tập đoàn Oji Holdings',
  },
  {
    key: 'history',
    path: '/lich-su-hinh-thanh.html',
    labelVi: 'Lịch sử hình thành',
    labelEn: 'History & Milestones',
    documentTitle: 'Lịch sử hình thành — Ojitex Việt Nam | Hơn 25 năm phát triển',
  },
  {
    key: 'mission-vision',
    path: '/su-menh-tam-nhin.html',
    labelVi: 'Sứ mệnh, Tầm nhìn',
    labelEn: 'Mission & Vision',
    documentTitle: 'Sứ mệnh, Tầm nhìn — Ojitex Việt Nam | Tương lai bao bì xanh',
  },
  {
    key: 'core-values',
    path: '/gia-tri-cot-loi.html',
    labelVi: 'Giá trị cốt lõi',
    labelEn: 'Core Values',
    documentTitle: 'Giá trị cốt lõi — Ojitex Việt Nam | 6 Trụ cột văn hóa doanh nghiệp',
  },
  {
    key: 'certifications',
    path: '/chung-nhan-dat-duoc.html',
    labelVi: 'Chứng nhận đạt được',
    labelEn: 'Certifications',
    documentTitle: 'Chứng nhận đạt được — Ojitex Việt Nam | ISO 9001 · ISO 14001 · SMETA · FSC',
  },
];

export const DETAILED_HISTORY_TIMELINE = [
  {
    year: '2000',
    location: 'KCN Biên Hòa II, Đồng Nai',
    title: 'Khởi đặt nền móng tại Việt Nam',
    summary:
      'Thành lập Công ty TNHH Ojitex (Việt Nam) với 100% vốn đầu tư từ Tập đoàn Oji Holdings Nhật Bản, đưa dây chuyền sản xuất thùng carton sóng chuẩn JIS vào phục vụ các nhà máy FDI đầu tiên.',
  },
  {
    year: '2008',
    location: 'Bình Dương & Miền Trung',
    title: 'Mở rộng quy mô tại VSIP II-A và mạng lưới Miền Trung',
    summary:
      'Đưa vào vận hành nhà máy Bình Dương và hệ thống cung ứng Miền Trung nhằm rút ngắn thời gian giao hàng Just-In-Time cho các cụm công nghiệp điện tử, đồ uống và may mặc.',
  },
  {
    year: '2016',
    location: 'Long Thành, Đồng Nai',
    title: 'Khánh thành nhà máy Long Thành & Chuẩn hóa ISO/SMETA',
    summary:
      'Mở rộng phân xưởng bao bì xuất khẩu gần trục cảng nước sâu Cái Mép – Thị Vải, đồng bộ hệ thống quản lý chất lượng ISO 9001, môi trường ISO 14001 và trách nhiệm xã hội SMETA.',
  },
  {
    year: '2021',
    location: 'Hải Phòng & Hệ thống Liên kết',
    title: 'Kết nối mạng lưới Bắc – Trung – Nam & Bao bì United',
    summary:
      'Hoàn thiện độ phủ toàn quốc thông qua nhà máy tại KCN Nomura Hải Phòng cùng hệ thống thành viên Công ty TNHH Bao bì United, bảo đảm năng lực dự phòng chuỗi cung ứng liên vùng.',
  },
  {
    year: '2026',
    location: 'Toàn hệ thống Ojitex Việt Nam',
    title: 'Kỷ nguyên 25+ năm Di sản xanh & Giải pháp không nhựa',
    summary:
      'Triển khai điện mặt trời áp mái, mở rộng trung tâm thiết kế R&D cho 6 giải pháp bao bì sáng tạo (Easy Display, Saving Cost, Innovative Design) và khay đệm giấy thay thế xốp EPS.',
  },
];

export const DETAILED_CORE_VALUES = [
  {
    index: '01.',
    name: 'Trách nhiệm',
    subtitle: 'Ownership & Commitment',
    description:
      'Cam kết thực chất đối với từng đơn hàng, từng thông số kỹ thuật và sự an toàn của người lao động trong mọi công đoạn vận hành máy sóng và giao nhận.',
    practice: 'Duy trì họp An toàn Lao động (OAP) định kỳ và kiểm tra chất lượng 100% lô xuất xưởng.',
  },
  {
    index: '02.',
    name: 'Sáng tạo',
    subtitle: 'Innovative Packaging',
    description:
      'Không ngừng nghiên cứu cấu trúc bế khuôn mới giúp khách hàng giảm trọng lượng giấy, tăng khả năng trưng bày tại siêu thị và thay thế nhựa dùng một lần.',
    practice: 'Ứng dụng 6 nhóm giải pháp độc quyền từ Oji Holdings và dựng mẫu thử CAD trong 24 giờ.',
  },
  {
    index: '03.',
    name: 'Hợp tác',
    subtitle: 'Japan–Vietnam Synergy',
    description:
      'Gắn kết chặt chẽ giữa kỹ sư Nhật Bản, đội ngũ kỹ thuật Việt Nam và nhà máy khách hàng để giải quyết tận gốc bài toán đóng gói trên dây chuyền tự động.',
    practice: 'Đồng bộ lịch cung ứng Just-In-Time xuyên suốt 6 cơ sở sản xuất trên toàn quốc.',
  },
  {
    index: '04.',
    name: 'Bền vững',
    subtitle: 'Green Legacy',
    description:
      'Đặt bảo vệ môi trường làm trọng tâm tăng trưởng thông qua nguồn giấy tái chế có kiểm soát, mực in gốc nước, keo tinh bột tự nhiên và năng lượng sạch.',
    practice: 'Thu hồi 100% giấy biên cắt tái chế khép kín và tổ chức lễ trồng cây thường niên.',
  },
  {
    index: '05.',
    name: 'Kỷ luật',
    subtitle: 'Kaizen Precision',
    description:
      'Tuân thủ nghiêm ngặt quy trình vận hành chuẩn Nhật Bản (5S & Kaizen), đảm bảo độ phẳng tấm bìa, dung sai đường cấn ±0,5 mm và đúng hẹn 99,4%.',
    practice: 'Chuẩn hóa quy trình kiểm soát độ ẩm 7%–9% và chỉ số nén hộp BCT/ECT theo chuẩn JIS.',
  },
  {
    index: '06.',
    name: 'Chính trực',
    subtitle: 'Ethical Integrity',
    description:
      'Minh bạch thông số định lượng giấy, xuất xứ nguyên liệu và trách nhiệm đạo đức kinh doanh với khách hàng, nhà cung cấp và cộng đồng địa phương.',
    practice: 'Tuân thủ toàn diện bộ tiêu chuẩn kiểm toán đạo đức thương mại quốc tế SMETA.',
  },
];

export const CERTIFICATIONS_LIST = [
  {
    code: 'ISO 9001:2015',
    title: 'Hệ thống Quản lý Chất lượng Quốc tế',
    scope: 'Áp dụng cho thiết kế cấu trúc, sản xuất tấm sóng A–EB, thùng carton RSC và bao bì Offset.',
    body: 'Kiểm soát chặt chẽ sai số cắt bế ±0,5 mm, độ ẩm tấm bìa và độ bền nén hộp trước khi giao hàng.',
    metrics: 'Dung sai ±0,5 mm · Kiểm định JIS/ASTM',
  },
  {
    code: 'ISO 14001:2015',
    title: 'Hệ thống Quản lý Môi trường',
    scope: 'Áp dụng đồng bộ tại các nhà máy Biên Hòa II, Long Thành, Bình Dương và hệ thống phía Bắc.',
    body: 'Tối ưu tuần hoàn hơi nhiệt, xử lý nước thải khép kín, sử dụng mực gốc nước và keo tinh bột tự nhiên.',
    metrics: '100% thu hồi giấy phế biên tái chế',
  },
  {
    code: 'SMETA 4-Pillar',
    title: 'Chuẩn mực Đạo đức Kinh doanh & An toàn',
    scope: 'Đánh giá bởi Sedex theo 4 trụ cột: Lao động, An toàn Sức khỏe, Môi trường và Đạo đức kinh doanh.',
    body: 'Đáp ứng điều kiện chuỗi cung ứng khắt khe của các tập đoàn đa quốc gia tại Nhật Bản, Châu Âu và Hoa Kỳ.',
    metrics: 'Môi trường làm việc an toàn OAP',
  },
  {
    code: 'FSC-COC',
    title: 'Chuỗi Hành trình Sản phẩm Rừng bền vững',
    scope: 'Kiểm soát nguồn gốc bột giấy và giấy cuộn nguyên liệu từ rừng trồng được quản lý có trách nhiệm.',
    body: 'Cho phép đối tác xuất khẩu truy xuất minh bạch chứng chỉ bao bì xanh trên thị trường quốc tế.',
    metrics: 'Truy xuất minh bạch nguồn giấy Kraft',
  },
];

export const QUALITY_TESTING_MATRIX = [
  {
    parameter: 'Độ nén cạnh (ECT)',
    standard: 'JIS Z 0403 / ASTM D2808',
    purpose: 'Đánh giá khả năng chịu tải đứng của vách thùng carton khi xếp chồng lưu kho',
  },
  {
    parameter: 'Lực nén hộp (BCT)',
    standard: 'JIS Z 0212',
    purpose: 'Kiểm nghiệm tải trọng cực đại trên toàn khối thùng thành phẩm trong container',
  },
  {
    parameter: 'Độ bục (Bursting Strength)',
    standard: 'JIS P 8112 / Mullen Test',
    purpose: 'Đo độ dai sợi giấy Kraft trước tác động va đập và xuyên thủng ngoại lực',
  },
  {
    parameter: 'Độ ẩm & Độ phẳng tấm sóng',
    standard: 'Tiêu chuẩn nội bộ Oji Group (7% – 9%)',
    purpose: 'Đảm bảo máy đóng gói Wrap Around tự động vận hành ổn định, không kẹt phôi',
  },
];
