import fs from 'fs';
import path from 'path';

export interface ProductRecord {
  id: string;
  name: string;
  category:
    | 'Thùng Carton RSC & Wrap Around'
    | 'Tấm Sóng Kỹ Thuật'
    | 'Bao Bì Trưng Bày & Sáng Tạo'
    | 'Giải Pháp Xanh Bền Vững';
  fluteGroup: 'Sóng A / AA / AB' | 'Sóng B / C / CB' | 'Sóng E / EB';
  summary: string;
  specs: string;
  image?: string;
  svgDiagramType?: 'flute' | 'diecut' | 'cushion' | 'fsc-roll';
  featured?: boolean;
  technicalDetails: {
    fluteStructure: string;
    gsmRange: string;
    compression: string;
    printing: string;
    applications: string;
    certifications: string;
  };
}

export interface TeamMemberRecord {
  id: string;
  initials: string;
  name: string;
  role: string;
  department: string;
  experience: string;
  bio: string;
}

export interface FacilityBranchRecord {
  id: string;
  name: string;
  region: string;
  role: string;
  address: string;
  phone: string;
  email: string;
  capacity: string;
  standards: string;
  coordinatesLabel: string;
}

export interface NewsArticleRecord {
  id: string;
  title: string;
  category: 'Phát triển bền vững' | 'Sự kiện & Triển lãm' | 'Văn hóa doanh nghiệp';
  date: string;
  readTime: string;
  excerpt: string;
  image?: string;
  featured?: boolean;
  content: string[];
}

export type InquiryStatus = 'Mới tiếp nhận' | 'Đang tư vấn' | 'Đã báo giá';

export interface InquiryRecord {
  id: string;
  code: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  branchId: string;
  branchName: string;
  productInterest: string;
  monthlyVolume: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

export interface StoreSchema {
  adminCredentialHash: string | null;
  products: ProductRecord[];
  news: NewsArticleRecord[];
  team: TeamMemberRecord[];
  branches: FacilityBranchRecord[];
  inquiries: InquiryRecord[];
}

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');

const INITIAL_STORE: StoreSchema = {
  adminCredentialHash: null,
  products: [
    {
      id: 'rsc-high-tech-print',
      name: 'Sản Phẩm In Công Nghệ Cao RSC',
      category: 'Thùng Carton RSC & Wrap Around',
      fluteGroup: 'Sóng B / C / CB',
      summary:
        'Thùng đối khẩu thông dụng (Regular Slotted Container) ứng dụng công nghệ in Flexo sắc nét, đáp ứng tiêu chuẩn nhận diện thương hiệu khắt khe cho thực phẩm, đồ uống và FMCG.',
      specs: 'Sóng B / C / BC · In Flexo đa sắc · Độ chuẩn xác đường cấn cao',
      image: '/src/assets/images/product_rsc_flexo_verified_1796033396862.jpg',
      featured: true,
      technicalDetails: {
        fluteStructure: '3 lớp (Sóng B, C, E) hoặc 5 lớp (Sóng AB, BC, CB)',
        gsmRange: '125 gsm – 250 gsm giấy mặt Kraft nâu / trắng chuẩn Nhật',
        compression: 'Kiểm định lực nén hộp BCT & nén cạnh ECT theo tiêu chuẩn JIS',
        printing: 'In Flexo mực gốc nước sắc nét, hỗ trợ mã QR và phủ chống ẩm',
        applications: 'Thực phẩm đóng gói, đồ uống, hàng tiêu dùng nhanh & thương mại điện tử',
        certifications: 'ISO 9001 · ISO 14001 · SMETA',
      },
    },
    {
      id: 'wrap-around-carton',
      name: 'Thùng Carton Ôm Sát (Wrap Around Carton)',
      category: 'Thùng Carton RSC & Wrap Around',
      fluteGroup: 'Sóng B / C / CB',
      summary:
        'Giải pháp bao bì chuyên dụng ôm khít sản phẩm, tối ưu không gian lưu trữ và tăng tốc độ đóng gói trên dây chuyền đóng hộp tự động công suất lớn.',
      specs: 'Tiết kiệm phôi giấy · Đóng gói tự động · Chịu rung lắc vận chuyển',
      image: '/src/assets/images/product_wrap_around_clean_1796033342800.jpg',
      featured: true,
      technicalDetails: {
        fluteStructure: 'Sóng B, C hoặc E đồng đều độ dày, sai số cắt bế ±0,5 mm',
        gsmRange: '140 gsm – 220 gsm giấy độ cứng cao chuyên chạy máy Wrap Around',
        compression: 'Ôm sát khối hàng giúp tăng khả năng chịu xếp chồng trên pallet',
        printing: 'In Flexo trực tiếp kết hợp vạch định vị cảm biến máy đóng gói',
        applications: 'Sữa hộp, nước giải khát, đồ hộp và hàng tiêu dùng sản lượng lớn',
        certifications: 'ISO 9001 · ISO 14001 · An toàn tiếp xúc gián tiếp',
      },
    },
    {
      id: 'corrugated-flute-sheets',
      name: 'Hệ Thống Tấm Sóng Kỹ Thuật (A, AA, AB, B, C, CB, E, EB)',
      category: 'Tấm Sóng Kỹ Thuật',
      fluteGroup: 'Sóng A / AA / AB',
      summary:
        'Cung ứng đầy đủ 8 biên dạng tấm sóng gợn sóng từ sóng E siêu mịn đến sóng đôi AA/AB siêu chịu lực, đáp ứng linh hoạt mọi yêu cầu gia công và lót hàng.',
      specs: '8 loại sóng A / AA / AB / B / C / CB / E / EB · Độ phẳng tối ưu',
      svgDiagramType: 'flute',
      technicalDetails: {
        fluteStructure: 'Sóng đơn (A, B, C, E) và sóng đôi cường lực (AA, AB, CB, EB)',
        gsmRange: '105 gsm – 300 gsm đa dạng định lượng lớp mặt và lớp sóng',
        compression: 'Độ ẩm tấm bìa ổn định 7% – 9%, chống cong vênh khi in Offset hoặc bế',
        printing: 'Tấm phôi phẳng sẵn sàng cho in Flexo, bồi Offset hoặc gia công vách ngăn',
        applications: 'Lót pallet, vách ngăn thùng hàng, gia công hộp bế và bao bì công nghiệp',
        certifications: 'ISO 9001 · ISO 14001',
      },
    },
    {
      id: 'easy-display-solutions',
      name: 'Bao Bì Trưng Bày Easy Display & Multi Mode',
      category: 'Bao Bì Trưng Bày & Sáng Tạo',
      fluteGroup: 'Sóng E / EB',
      summary:
        'Thiết kế bế khuôn tích hợp đường xé sẵn giúp chuyển đổi nhanh từ thùng vận chuyển sang kệ trưng bày bắt mắt tại siêu thị và chuỗi bán lẻ.',
      specs: 'Easy Display · Efficient Display · Multi Mode Display',
      svgDiagramType: 'diecut',
      technicalDetails: {
        fluteStructure: 'Sóng E, B hoặc EB kết hợp đường xé perforation chuẩn lực kéo tay',
        gsmRange: '125 gsm – 200 gsm giấy mặt trắng in ấn thẩm mỹ cao',
        compression: 'Giữ vững kết cấu khay trưng bày sau khi tháo nắp bảo vệ',
        printing: 'In Flexo chất lượng cao hoặc bồi giấy Offset sắc nét toàn bề mặt',
        applications: 'Kênh siêu thị hiện đại, cửa hàng tiện lợi, trưng bày khuyến mãi',
        certifications: 'ISO 9001 · SMETA',
      },
    },
    {
      id: 'industrial-export-cushion',
      name: 'Giải Pháp Chèn Đệm & Bảo Vệ Hàng Xuất Khẩu',
      category: 'Tấm Sóng Kỹ Thuật',
      fluteGroup: 'Sóng A / AA / AB',
      summary:
        'Hệ thống vách ngăn, thanh gia cố và khay định hình bằng bìa carton thay thế mút xốp, bảo vệ an toàn linh kiện điện tử và phụ tùng cơ khí.',
      specs: 'Saving Cost · Thay thế xốp EPS · Miễn hun trùng xuất khẩu',
      svgDiagramType: 'cushion',
      technicalDetails: {
        fluteStructure: 'Kết cấu sóng đôi AB/BC gấp đa lớp hấp thụ va chạm đa hướng',
        gsmRange: '175 gsm – 275 gsm giấy Kraft sợi dài chịu ẩm tốt',
        compression: 'Kiểm định chống rung lắc và thả rơi cho kiện hàng xuất khẩu đường biển',
        printing: 'In ký hiệu phân loại linh kiện và hướng dẫn lắp ráp trên khay',
        applications: 'Điện tử, ô tô - xe máy, máy móc chính xác & hàng xuất khẩu FDI',
        certifications: 'ISO 9001 · ISO 14001 · Miễn kiểm dịch thực vật',
      },
    },
    {
      id: 'green-packaging-fsc',
      name: 'Bao Bì Bền Vững & Hộp Offset Thân Thiện Môi Trường',
      category: 'Giải Pháp Xanh Bền Vững',
      fluteGroup: 'Sóng E / EB',
      summary:
        'Dòng sản phẩm tối ưu vòng đời môi trường sử dụng sợi giấy tái chế có kiểm soát, mực gốc nước và thiết kế giảm thiểu khối lượng vật liệu dư thừa.',
      specs: 'Tái chế 100% · Mực gốc nước · Giảm phát thải vòng đời sản phẩm',
      svgDiagramType: 'fsc-roll',
      technicalDetails: {
        fluteStructure: 'Sóng E / B / EB tối ưu tỷ lệ độ bền trên trọng lượng giấy',
        gsmRange: '110 gsm – 190 gsm nguồn giấy tái chế và giấy rừng trồng bền vững',
        compression: 'Đáp ứng tiêu chuẩn đóng gói xanh của các nhà bán lẻ EU & Nhật Bản',
        printing: 'Mực in gốc nước không kim loại nặng và keo tinh bột sinh học',
        applications: 'May mặc xuất khẩu, thực phẩm hữu cơ, hàng tiêu dùng bền vững',
        certifications: 'ISO 14001 · SMETA · Chính sách môi trường Oji Group',
      },
    },
  ],
  news: [
    {
      id: 'trien-lam-bao-bi-sang-tao-ben-vung',
      title: 'Ojitex Việt Nam giới thiệu hệ sinh thái 6 giải pháp bao bì sáng tạo và bền vững',
      category: 'Sự kiện & Triển lãm',
      date: '18/11/2026',
      readTime: '4 phút đọc',
      featured: true,
      image: '/src/assets/images/news_green_sustainability_1796010687933.jpg',
      excerpt:
        'Tại triển lãm bao bì sáng tạo, Ojitex trưng bày các thiết kế Easy Display, Saving Cost, Wrap Around và đệm giấy thân thiện môi trường thu hút đông đảo đối tác FDI.',
      content: [
        'Hướng đến mục tiêu tối ưu hóa chuỗi cung ứng và giảm phát thải nhựa trong ngành đóng gói, Ojitex (Việt Nam) đã giới thiệu trọn bộ 6 nhóm giải pháp bao bì sáng tạo gồm Easy Display, Saving Cost, Innovative Design, Efficient Display, Efficient Packing và Multi Mode Display.',
        'Các mẫu thùng carton thực tế giúp doanh nghiệp bán lẻ rút ngắn thời gian đưa hàng lên kệ, đồng thời chứng minh khả năng chịu lực bền bỉ của vật liệu giấy sóng khi thay thế các khay đệm xốp nhựa truyền thống.',
        'Sự kiện khẳng định bước tiến của Ojitex trong việc chuyển giao công nghệ bao bì từ Tập đoàn Oji Holdings Nhật Bản vào thực tiễn sản xuất tại Việt Nam.',
      ],
    },
    {
      id: 'le-trong-cay-ky-niem-tap-doan-oji',
      title: 'Lễ trồng cây kỷ niệm thành lập Tập đoàn Oji — Lan tỏa hành động vì môi trường xanh',
      category: 'Phát triển bền vững',
      date: '05/11/2026',
      readTime: '3 phút đọc',
      excerpt:
        'Ban lãnh đạo cùng toàn thể cán bộ nhân viên tại các chi nhánh đồng loạt tham gia hoạt động trồng cây xanh, hiện thực hóa chính sách môi trường của doanh nghiệp.',
      content: [
        'Nằm trong chuỗi hoạt động thường niên kỷ niệm ngày thành lập Tập đoàn Oji Holdings Nhật Bản, Ojitex (Việt Nam) đã tổ chức lễ trồng cây xanh tại khuôn viên nhà máy và các khu vực phụ cận.',
        'Hoạt động không chỉ góp phần tăng độ che phủ xanh quanh khu công nghiệp mà còn nâng cao ý thức tiết kiệm tài nguyên giấy, nước và năng lượng cho mỗi thành viên trong công ty.',
        'Song song với trồng cây, Ojitex tiếp tục duy trì nghiêm ngặt hệ thống quản lý môi trường ISO 14001 trong mọi công đoạn sản xuất tấm sóng và in ấn bao bì.',
      ],
    },
    {
      id: 'cuoc-hop-can-bo-an-toan-oap',
      title: 'Cuộc họp cán bộ an toàn (OAP) & Hội thi Rung Chuông Vàng văn hóa giao thông',
      category: 'Văn hóa doanh nghiệp',
      date: '24/10/2026',
      readTime: '3 phút đọc',
      excerpt:
        'Chuỗi chương trình nội bộ thiết thực giúp củng cố kỷ luật an toàn vận hành máy sóng và nâng cao ý thức tham gia giao thông an toàn cho đội ngũ nhân sự.',
      content: [
        'Trong quý IV, Ủy ban An toàn lao động của Ojitex (Việt Nam) đã tổ chức cuộc họp cán bộ an toàn (OAP) định kỳ nhằm rà soát quy trình vận hành thiết bị tại các phân xưởng Biên Hòa, Long Thành và Bình Dương.',
        'Đồng thời, chương trình giao lưu "Rung Chuông Vàng" với chủ đề lan tỏa văn hóa giao thông an toàn đã nhận được sự hưởng ứng sôi nổi từ đông đảo nhân viên, kết hợp cùng hành trình gắn kết Company Trip thường niên để bồi đắp tinh thần Hợp tác và Kỷ luật.',
      ],
    },
    {
      id: 'mo-rong-nang-luc-wrap-around-rsc',
      title: 'Nâng cấp chất lượng in công nghệ cao RSC và giải pháp thùng ôm sát Wrap Around',
      category: 'Sự kiện & Triển lãm',
      date: '10/10/2026',
      readTime: '4 phút đọc',
      excerpt:
        'Dây chuyền kiểm soát độ phẳng và đường cấn mới giúp các doanh nghiệp thực phẩm, đồ uống gia tăng tốc độ đóng gói tự động và độ sắc nét thương hiệu.',
      content: [
        'Nhằm đáp ứng đơn hàng tăng trưởng mạnh từ các nhà máy đồ uống và thực phẩm chế biến, Ojitex Việt Nam đã hoàn tất hiệu chuẩn đồng bộ dây chuyền sản xuất thùng RSC in công nghệ cao và dòng thùng Wrap Around carton.',
        'Khách hàng có thể linh hoạt lựa chọn giữa 8 loại biên dạng sóng từ sóng A, AA, AB, B, C, CB đến sóng mịn E và EB tùy theo tính chất bảo vệ và yêu cầu trưng bày của sản phẩm.',
      ],
    },
  ],
  team: [
    {
      id: 'ban-giam-doc-ojitex',
      initials: 'OJ',
      name: 'Ban Điều Hành Ojitex Việt Nam',
      role: 'Lãnh Đạo Chuyển Giao Công Nghệ Nhật Bản',
      department: 'Trụ Sở Chính Biên Hòa II',
      experience: 'Hơn 25 năm phát triển bền vững tại Việt Nam từ năm 2000',
      bio: 'Đội ngũ lãnh đạo Nhật – Việt trực thuộc Tập đoàn Oji Holdings trực tiếp điều phối chiến lược mở rộng mạng lưới nhà máy và chuẩn hóa chất lượng toàn hệ thống.',
    },
    {
      id: 'trung-tam-thiet-ke-sang-tao',
      initials: 'RD',
      name: 'Phòng Thiết Kế Bao Bì Sáng Tạo',
      role: 'Chuyên Gia Kết Cấu Easy Display & Wrap Around',
      department: 'Trung Tâm Nghiên Cứu & Phát Triển',
      experience: 'Tư vấn tối ưu hóa chi phí & công năng đóng gói chuyên sâu',
      bio: 'Phát triển các giải pháp Saving Cost, Innovative Design và đệm giấy thay thế nhựa giúp khách hàng nâng cao năng suất đóng gói và hình ảnh trưng bày.',
    },
    {
      id: 'khoi-quan-ly-chat-luong',
      initials: 'QA',
      name: 'Ban Quản Lý Chất Lượng & Môi Trường',
      role: 'Kiểm Định ISO 9001 · ISO 14001 · SMETA',
      department: 'Hệ Thống Đảm Bảo Chất Lượng',
      experience: 'Kiểm soát chặt chẽ từ nguyên liệu giấy cuộn đến thành phẩm',
      bio: 'Vận hành phòng thí nghiệm cơ lý kiểm tra thông số các dòng sóng A, AA, AB, B, C, CB, E, EB và duy trì chuẩn mực trách nhiệm xã hội SMETA.',
    },
    {
      id: 'khoi-san-xuat-bien-hoa',
      initials: 'SX',
      name: 'Khối Vận Hành Nhà Máy Sóng & Offset',
      role: 'Kỹ Sư Dây Chuyền Tạo Sóng & In Công Nghệ Cao',
      department: 'Vận Hành Sản Xuất Toàn Quốc',
      experience: 'Quản trị sản xuất Kaizen Nhật Bản & giao hàng đúng hẹn',
      bio: 'Làm chủ dây chuyền sản xuất thùng RSC, hộp Offset và cắt tấm sóng chính xác cao phục vụ liên tục cho các khu công nghiệp lớn.',
    },
    {
      id: 'ban-an-toan-oap',
      initials: 'AT',
      name: 'Ủy Ban An Toàn Lao Động (OAP)',
      role: 'Văn Hóa An Toàn & Môi Trường Làm Việc Xanh',
      department: 'An Toàn & Phúc Lợi Nhân Sự',
      experience: 'Duy trì các cuộc họp cán bộ an toàn OAP định kỳ toàn hệ thống',
      bio: 'Xây dựng môi trường làm việc kỷ luật, an toàn và gắn kết thông qua các chương trình đào tạo an toàn lao động và văn hóa giao thông.',
    },
    {
      id: 'khoi-tu-van-khach-hang',
      initials: 'CS',
      name: 'Đội Ngũ Tư Vấn Chuỗi Cung Ứng',
      role: 'Đồng Hành Cùng Ngành Điện Tử, Thực Phẩm & May Mặc',
      department: 'Kinh Doanh & Dịch Vụ Khách Hàng',
      experience: 'Hỗ trợ kỹ thuật nhanh tại Miền Nam, Miền Trung & Miền Bắc',
      bio: 'Tiếp nhận yêu cầu đóng gói thực tế, phối hợp cùng kỹ sư thiết kế ra mẫu thử nhanh chóng và tối ưu lịch giao hàng Just-In-Time.',
    },
  ],
  branches: [
    {
      id: 'bien-hoa',
      name: 'Trụ Sở Chính & Nhà Máy Biên Hòa II',
      region: 'Miền Nam · Đồng Nai',
      role: 'Trụ sở điều hành & nhà máy bao bì gợn sóng chủ lực',
      address: 'Số 12, Đường 9A, KCN Biên Hòa II, Phường Long Bình Tân, TP. Biên Hòa, Tỉnh Đồng Nai',
      phone: '(0251) 3836 128',
      email: 'info@ojitex.com.vn',
      capacity: 'Dây chuyền sản xuất thùng carton 3–7 lớp & phòng thiết kế sáng tạo',
      standards: 'ISO 9001 · ISO 14001 · SMETA',
      coordinatesLabel: '10.916° N · 106.854° E',
    },
    {
      id: 'long-thanh',
      name: 'Chi Nhánh Nhà Máy Long Thành',
      region: 'Miền Nam · Đồng Nai',
      role: 'Nhà máy chuyên sản xuất bao bì công nghiệp & xuất khẩu',
      address: 'Lô H, KCN Lộc An - Bình Sơn, Huyện Long Thành, Tỉnh Đồng Nai',
      phone: '(0251) 3514 890',
      email: 'info@ojitex.com.vn',
      capacity: 'Cung ứng nhanh cho cụm cảng xuất khẩu & khu công nghiệp phía Đông',
      standards: 'ISO 9001 · ISO 14001 · SMETA',
      coordinatesLabel: '10.793° N · 106.982° E',
    },
    {
      id: 'binh-duong',
      name: 'Chi Nhánh Nhà Máy Bình Dương',
      region: 'Miền Nam · Bình Dương',
      role: 'Nhà máy cung ứng linh hoạt vùng kinh tế trọng điểm',
      address: 'Số 26, Đường số 27, KCN VSIP II-A, TP. Tân Uyên, Tỉnh Bình Dương',
      phone: '(0274) 3802 456',
      email: 'info@ojitex.com.vn',
      capacity: 'Phục vụ các doanh nghiệp điện tử, đồ uống, thực phẩm & hàng tiêu dùng',
      standards: 'ISO 9001 · ISO 14001 · SMETA',
      coordinatesLabel: '11.087° N · 106.716° E',
    },
    {
      id: 'mien-trung-bac',
      name: 'Chi Nhánh Miền Trung & Hệ Thống Phía Bắc',
      region: 'Miền Trung & Miền Bắc',
      role: 'Mạng lưới phân phối & nhà máy liên kết toàn quốc',
      address: 'Chi nhánh phân phối Miền Trung & Hệ thống nhà máy Ojitex KCN Nomura Hải Phòng',
      phone: '(0225) 3743 210',
      email: 'info@ojitex.com.vn',
      capacity: 'Đáp ứng đồng bộ chuỗi cung ứng bao bì từ Bắc vào Nam',
      standards: 'ISO 9001 · ISO 14001 · FSC-COC',
      coordinatesLabel: '20.881° N · 106.605° E',
    },
  ],
  inquiries: [
    {
      id: 'inq-seed-1',
      code: 'OJT-2026-0142',
      fullName: 'Trần Minh Tuấn',
      company: 'Công ty TNHH Linh Kiện Điện Tử Nippon Vina',
      email: 'tuan.tran@nipponvina.vn',
      phone: '0908456789',
      branchId: 'bien-hoa',
      branchName: 'Trụ Sở Chính & Nhà Máy Biên Hòa II',
      productInterest: 'Giải Pháp Chèn Đệm & Bảo Vệ Hàng Xuất Khẩu',
      monthlyVolume: '20.000 – 100.000 thùng / tháng',
      message: 'Cần thiết kế khay đệm carton sóng AB thay thế xốp EPS cho dòng bo mạch xuất khẩu sang Nhật.',
      status: 'Đang tư vấn',
      createdAt: '2026-11-28T09:15:00.000Z',
    },
    {
      id: 'inq-seed-2',
      code: 'OJT-2026-0143',
      fullName: 'Nguyễn Thị Lan Phương',
      company: 'Thực Phẩm Xanh Mekong',
      email: 'phuong.nguyen@mekongfoods.vn',
      phone: '0912334455',
      branchId: 'binh-duong',
      branchName: 'Chi Nhánh Nhà Máy Bình Dương',
      productInterest: 'Thùng Carton Ôm Sát (Wrap Around Carton)',
      monthlyVolume: 'Trên 100.000 thùng / tháng',
      message: 'Yêu cầu chạy mẫu thử thùng Wrap Around sóng B cho dây chuyền đóng lốc nước giải khát tại VSIP II-A.',
      status: 'Mới tiếp nhận',
      createdAt: '2026-11-29T14:40:00.000Z',
    },
  ],
};

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function readStore(): StoreSchema {
  ensureDataDir();
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(INITIAL_STORE, null, 2), 'utf8');
    return structuredClone(INITIAL_STORE);
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreSchema>;
    return {
      adminCredentialHash: parsed.adminCredentialHash ?? null,
      products: Array.isArray(parsed.products) ? parsed.products : INITIAL_STORE.products,
      news: Array.isArray(parsed.news) ? parsed.news : INITIAL_STORE.news,
      team: Array.isArray(parsed.team) ? parsed.team : INITIAL_STORE.team,
      branches: Array.isArray(parsed.branches) ? parsed.branches : INITIAL_STORE.branches,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : INITIAL_STORE.inquiries,
    };
  } catch {
    return structuredClone(INITIAL_STORE);
  }
}

export function writeStore(nextStore: StoreSchema): void {
  ensureDataDir();
  const tempPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(nextStore, null, 2), 'utf8');
  fs.renameSync(tempPath, STORE_PATH);
}
