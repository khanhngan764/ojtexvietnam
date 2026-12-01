export interface HeroSlide {
  id: string;
  shortLabel: string;
  kicker: string;
  headline: string;
  description: string;
  ctaLabel: string;
  targetPath: string;
  image: string;
  imageAlt: string;
  highlightStat: string;
  highlightDetail: string;
}

export interface InnovativeSolution {
  id: string;
  code: string;
  englishName: string;
  vietnameseTitle: string;
  summary: string;
  benefitMetric: string;
  industries: string;
  structureNote: string;
  image: string;
}

export interface ProductItem {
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

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  department: string;
  experience: string;
  bio: string;
}

export interface FacilityBranch {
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

export interface NewsArticle {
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

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-legacy-25',
    shortLabel: '01. 25 Năm Di sản xanh',
    kicker: 'GIẢI PHÁP BAO BÌ CARTON CÔNG NGHIỆP & XUẤT KHẨU',
    headline: 'Giải pháp bao bì carton chuẩn Nhật: Tối ưu bảo vệ và chi phí chuỗi cung ứng',
    description:
      'Ứng dụng 6 nhóm giải pháp thiết kế cấu trúc từ Tập đoàn Oji Holdings, đáp ứng tiêu chuẩn đóng gói tự động, chịu lực cao và xuất khẩu cho nhà máy FDI, điện tử và FMCG.',
    ctaLabel: 'Xem danh mục sản phẩm',
    targetPath: '/san-pham',
    image: '/assets/aistudio/Ojislide1_bb202a2c.jpg',
    imageAlt: 'Ojitex Việt Nam - 25 năm Di sản xanh, Tương lai sáng (Green Legacy, Bright Future)',
    highlightStat: '25 Năm',
    highlightDetail: 'Di sản xanh – Tương lai sáng đồng hành cùng công nghiệp Việt Nam từ năm 2000',
  },
  {
    id: 'slide-headquarters',
    shortLabel: '02. Nhà máy Biên Hòa II',
    kicker: 'CÔNG TY TNHH OJITEX (VIỆT NAM) · 100% VỐN NHẬT BẢN',
    headline: 'Hệ thống nhà máy quy mô lớn đạt chuẩn quản trị Nhật Bản Kaizen & ISO',
    description:
      'Trụ sở chính tại KCN Biên Hòa II cùng mạng lưới nhà máy tại Bình Dương, Long Thành, Miền Trung và Hải Phòng đảm bảo năng lực cung ứng ổn định và giao hàng Just-In-Time toàn quốc.',
    ctaLabel: 'Khám phá mạng lưới nhà máy',
    targetPath: '/mang-luoi-chi-nhanh',
    image: '/assets/aistudio/Ojislide2_4547796c.jpg',
    imageAlt: 'Trụ sở chính và nhà máy sản xuất Công ty TNHH Ojitex (Việt Nam) tại KCN Biên Hòa II',
    highlightStat: '4 Cụm · 6 Nhà máy',
    highlightDetail: 'Mạng lưới cung ứng phủ khắp Bắc – Trung – Nam cùng Công ty TNHH Bao bì United',
  },
  {
    id: 'slide-modern-plant',
    shortLabel: '03. Chuẩn mực Xanh & SMETA',
    kicker: 'ISO 9001 · ISO 14001 · TIÊU CHUẨN TRÁCH NHIỆM XÃ HỘI SMETA',
    headline: 'Sản xuất bao bì carton bền vững hướng đến tương lai xanh cho chuỗi cung ứng',
    description:
      'Khuôn viên nhà máy hiện đại tích hợp quy trình kiểm soát chất lượng nghiêm ngặt, nguyên liệu giấy FSC, mực in gốc nước và keo tinh bột thân thiện môi trường.',
    ctaLabel: 'Xem năng lực sản xuất',
    targetPath: '/nang-luc-nha-may',
    image: '/assets/aistudio/Ojislide3_8dee9f93.jpg',
    imageAlt: 'Khuôn viên nhà máy hiện đại xanh sạch của Công ty TNHH Ojitex (Việt Nam)',
    highlightStat: 'ISO & SMETA',
    highlightDetail: 'Chuẩn mực quản trị chất lượng, môi trường và trách nhiệm xã hội quốc tế',
  },
];

export const HERO_METRICS = [
  { value: '2000', label: 'Năm thành lập Ojitex tại Việt Nam' },
  { value: '150+ Năm', label: 'Di sản ngành giấy Tập đoàn Oji Holdings' },
  { value: '8 Loại sóng', label: 'Hệ sóng A, AA, AB, B, C, CB, E, EB' },
  { value: 'ISO & SMETA', label: 'Chứng nhận chất lượng & môi trường' },
];

export const COOPERATION_STEPS = [
  {
    step: '01.',
    title: 'Khảo sát & tiếp nhận quy cách',
    description: 'Tiếp nhận thông số sản phẩm, điều kiện vận chuyển, tải trọng xếp chồng và dây chuyền đóng gói tại nhà máy khách hàng.',
  },
  {
    step: '02.',
    title: 'Thiết kế CAD & ra mẫu thử 24h',
    description: 'Kỹ sư mô phỏng kết cấu sóng tối ưu (Saving Cost / Easy Display) và cắt mẫu thực tế để chạy thử nghiệm trực tiếp.',
  },
  {
    step: '03.',
    title: 'Kiểm định cơ lý chuẩn JIS/ASTM',
    description: 'Đo độ nén cạnh (ECT), lực nén hộp (BCT), độ chống ẩm và độ sắc nét mực in gốc nước trước khi chốt sản xuất hàng loạt.',
  },
  {
    step: '04.',
    title: 'Sản xuất & giao hàng Just-In-Time',
    description: 'Điều phối từ 4 cụm chi nhánh · 6 nhà máy liên kết (Biên Hòa, Long Thành, Bình Dương, Hải Phòng) đảm bảo đúng tiến độ dây chuyền.',
  },
];

export const INDUSTRIES_SERVED = [
  {
    name: 'Điện tử & Linh kiện chính xác',
    detail: 'Thùng 5–7 lớp, khay đệm giấy thay thế xốp chống tĩnh điện & va đập.',
  },
  {
    name: 'Thực phẩm & Đồ uống (FMCG)',
    detail: 'Thùng Wrap Around tốc độ cao, Easy Display trưng bày siêu thị & mực gốc nước.',
  },
  {
    name: 'Dệt may & Da giày xuất khẩu',
    detail: 'Thùng RSC chịu ẩm đường biển, tối ưu kích thước xếp kín container.',
  },
  {
    name: 'Hóa mỹ phẩm & Bán lẻ',
    detail: 'Bao bì hộp Offset, sóng E/EB bề mặt mịn in ấn sắc nét thương hiệu.',
  },
];

export const INNOVATIVE_SOLUTIONS: InnovativeSolution[] = [
  {
    id: 'easy-display',
    code: '01',
    englishName: 'Easy Display',
    vietnameseTitle: 'Mở hộp trưng bày nhanh tại điểm bán',
    summary:
      'Kết cấu đường xé thông minh (perforation) cho phép biến đổi trực tiếp thùng vận chuyển thành khay trưng bày sản phẩm trên kệ siêu thị chỉ trong một thao tác.',
    benefitMetric: 'Giảm 40% thời gian sắp xếp kệ hàng tại siêu thị & cửa hàng tiện lợi',
    industries: 'Thực phẩm đóng gói · Đồ uống · Hàng tiêu dùng nhanh (FMCG)',
    structureNote: 'Sử dụng sóng B hoặc E bề mặt phẳng mịn, giữ độ cứng khung hộp sau khi xé nắp.',
    image: '/src/assets/images/product_carton_box_1796010687453.jpg',
  },
  {
    id: 'saving-cost',
    code: '02',
    englishName: 'Saving Cost',
    vietnameseTitle: 'Tối ưu định lượng giấy & chi phí vận tải',
    summary:
      'Tính toán lại tỷ lệ kích thước lọt lòng và chuyển đổi biên dạng sóng hợp lý giúp giảm lượng bột giấy tiêu thụ và xếp kín hơn trên mỗi pallet container.',
    benefitMetric: 'Tiết kiệm 10% – 15% tổng chi phí bao bì và cước vận chuyển',
    industries: 'May mặc xuất khẩu · Nông sản chế biến · Thương mại điện tử',
    structureNote: 'Mô phỏng lực nén hộp BCT chuẩn Nhật để giữ nguyên khả năng xếp chồng khi giảm định lượng.',
    image: '/src/assets/images/about_oji_craftsmanship_1796010687569.jpg',
  },
  {
    id: 'innovative-design',
    code: '03',
    englishName: 'Innovative Design',
    vietnameseTitle: 'Thiết kế kết cấu sáng tạo thay thế mút xốp',
    summary:
      'Cấu trúc đệm giấy bế khuôn đa điểm hấp thụ xung lực rơi rớt, loại bỏ hoàn toàn xốp nhựa EPS trong đóng gói linh kiện điện tử và thiết bị gia dụng.',
    benefitMetric: '100% vật liệu giấy tái chế · Đạt chuẩn thả rơi xuất khẩu EU/Nhật Bản',
    industries: 'Linh kiện điện tử · Thiết bị gia dụng · Cơ khí chính xác',
    structureNote: 'Gấp phẳng khi lưu kho trước đóng gói, tiết kiệm 55% diện tích kho vật tư.',
    image: '/src/assets/images/product_wrap_around_clean_1796033342800.jpg',
  },
  {
    id: 'efficient-display',
    code: '04',
    englishName: 'Efficient Display',
    vietnameseTitle: 'Tối ưu hóa diện tích hiển thị thương hiệu',
    summary:
      'Thiết kế mặt cắt nghiêng và cửa sổ trưng bày kết hợp công nghệ in Flexo độ phân giải cao giúp sản phẩm nổi bật hơn trên quầy kệ bán lẻ hiện đại.',
    benefitMetric: 'Tăng 28% diện tích nhận diện nhãn hàng ở tầm nhìn người mua',
    industries: 'Mỹ phẩm · Bánh kẹo · Đồ dùng gia đình',
    structureNote: 'Kết hợp sóng E mịn và lớp mặt giấy trắng tráng phủ chống trầy xước.',
    image: '/src/assets/images/product_rsc_flexo_verified_1796033396862.jpg',
  },
  {
    id: 'efficient-packing',
    code: '05',
    englishName: 'Efficient Packing',
    vietnameseTitle: 'Tối ưu không gian xếp dỡ container',
    summary:
      'Thùng carton ôm sát (Wrap Around Carton) và thùng RSC chuẩn dung sai ±0,5 mm giúp máy đóng gói tốc độ cao vận hành trơn tru và tối đa hóa hệ số xếp đầy pallet container.',
    benefitMetric: 'Tăng 25% năng suất đóng gói và giảm khoảng trống container xuất khẩu',
    industries: 'Nhà máy đồ uống · Thực phẩm chế biến · Hóa mỹ phẩm',
    structureNote: 'Độ phẳng tấm bìa và rãnh cấn được kiểm soát đồng nhất trên dây chuyền sóng tự động.',
    image: '/src/assets/images/hero_ojitext_facility_1796010686480.jpg',
  },
  {
    id: 'multi-mode-display',
    code: '06',
    englishName: 'Multi Mode Display',
    vietnameseTitle: 'Linh hoạt quy cách đóng gói',
    summary:
      'Một thiết kế bao bì có thể trưng bày theo chiều đứng, chiều ngang hoặc xếp tầng dạng tháp quảng bá tùy theo không gian cửa hàng và quy cách đóng gói của đối tác.',
    benefitMetric: 'Đáp ứng linh hoạt 3 phương án bày bán chỉ với 1 mã khuôn duy nhất',
    industries: 'Bán lẻ hiện đại · Chuỗi siêu thị · Quà tặng doanh nghiệp',
    structureNote: 'Hệ thống khóa gài thông minh không cần băng keo phụ trợ khi dựng kệ.',
    image: '/src/assets/images/about_oji_craftsmanship_1796010687569.jpg',
  },
];

export const CORE_VALUES = [
  'Trách nhiệm',
  'Sáng tạo',
  'Hợp tác',
  'Bền vững',
  'Kỷ luật',
  'Chính trực',
];

export const HISTORY_MILESTONES = [
  {
    year: '2000',
    title: 'Thành lập Công ty TNHH Ojitex (Việt Nam)',
    description: 'Đặt nhà máy đầu tiên tại KCN Biên Hòa II, Đồng Nai, đưa công nghệ sản xuất bao bì carton chuẩn Nhật Bản vào Việt Nam.',
  },
  {
    year: '2008',
    title: 'Mở rộng chi nhánh Bình Dương & Miền Trung',
    description: 'Đưa vào vận hành nhà máy tại KCN VSIP II-A và mạng lưới phân phối miền Trung nhằm đáp ứng kịp thời nhu cầu FDI tăng trưởng nhanh.',
  },
  {
    year: '2016',
    title: 'Khánh thành nhà máy Long Thành & Chuẩn ISO/SMETA',
    description: 'Mở rộng quy mô bao bì công nghiệp xuất khẩu gần cảng nước sâu và hoàn thiện đồng bộ chứng nhận ISO 9001, ISO 14001, SMETA.',
  },
  {
    year: '2026',
    title: 'Chuyển đổi xanh & Giải pháp bao bì không nhựa',
    description: 'Tích hợp điện mặt trời áp mái và phát triển thế hệ đệm giấy định hình thay thế hoàn toàn xốp nhựa EPS cho doanh nghiệp xuất khẩu.',
  },
];

export const ABOUT_TABS = [
  {
    id: 'overview',
    label: 'Giới thiệu chung & Lịch sử',
    heading: 'Di sản hơn 150 năm của Tập đoàn Oji Holdings Nhật Bản tại Việt Nam',
    paragraphs: [
      'Công ty TNHH Ojitex (Việt Nam) là doanh nghiệp 100% vốn đầu tư Nhật Bản trực thuộc Tập đoàn Oji Holdings — tập đoàn giấy và bao bì hàng đầu Nhật Bản. Khởi đầu tại Việt Nam từ năm 2000, Ojitex không ngừng mở rộng mạng lưới nhà máy bao bì gợn sóng, bao bì hộp Offset và chi nhánh từ Bắc vào Nam.',
      'Sứ mệnh của chúng tôi là trở thành nhà sản xuất và cung cấp giải pháp bao bì carton hàng đầu tại Việt Nam, tiên phong mang đến các sản phẩm thân thiện với môi trường dựa trên 6 giá trị cốt lõi: Trách nhiệm · Sáng tạo · Hợp tác · Bền vững · Kỷ luật · Chính trực.',
    ],
    capabilities: [
      {
        index: '01.',
        title: 'Thiết kế bao bì sáng tạo (Innovative Packaging)',
        desc: 'Đội ngũ thiết kế cấu trúc tại Biên Hòa và các chi nhánh trực tiếp tư vấn các mẫu Easy Display, Saving Cost và Wrap Around phù hợp từng dây chuyền.',
      },
      {
        index: '02.',
        title: 'Hệ thống nhà máy sóng & hộp Offset trải dài toàn quốc',
        desc: 'Mạng lưới tại Biên Hòa II, Long Thành, Bình Dương, Miền Trung và hệ thống phía Bắc đảm bảo nguồn cung ổn định, giao hàng đúng tiến độ.',
      },
      {
        index: '03.',
        title: 'Chứng nhận chất lượng & trách nhiệm xã hội quốc tế',
        desc: 'Vận hành chuẩn mực theo hệ thống ISO 9001, ISO 14001 và đánh giá đạo đức kinh doanh SMETA đáp ứng yêu cầu các tập đoàn đa quốc gia.',
      },
    ],
  },
  {
    id: 'capacity',
    label: 'Năng lực & Công nghệ sóng',
    heading: 'Sản xuất đa dạng các loại sóng A, AA, AB, B, C, CB, E, EB chuẩn xác',
    paragraphs: [
      'Hệ thống dây chuyền tạo sóng tự động tốc độ cao kết hợp máy in Flexo nhiều màu và máy bế phẳng giúp Ojitex sản xuất đồng bộ từ thùng đối khẩu RSC thông dụng đến thùng công nghiệp 5–7 lớp chịu tải nặng.',
      'Mỗi lô tấm sóng và thành phẩm trước khi xuất xưởng đều trải qua quy trình kiểm tra lực nén cạnh, độ bục và độ bám dính mực in theo tiêu chuẩn công nghiệp Nhật Bản.',
    ],
    capabilities: [
      {
        index: '01.',
        title: 'Công nghệ in Flexo độ sắc nét cao trên RSC',
        desc: 'Thể hiện trung thực nhận diện thương hiệu, mã vạch GS1 và ký hiệu logistics trên cả giấy mặt nâu và giấy mặt trắng.',
      },
      {
        index: '02.',
        title: 'Thùng ôm sát Wrap Around cho dây chuyền tốc độ cao',
        desc: 'Độ chuẩn xác đường cấn gấp giúp tiết kiệm 15% diện tích giấy và đồng bộ hoàn hảo với máy đóng gói tự động.',
      },
      {
        index: '03.',
        title: 'Đóng gói chuyên dụng thay thế vật liệu nhựa',
        desc: 'Phát triển khay chèn, vách ngăn và hộp bế khuôn giúp doanh nghiệp điện tử, may mặc, thực phẩm giảm rác thải nhựa.',
      },
    ],
  },
  {
    id: 'sustainability',
    label: 'Phát triển bền vững & SMETA',
    heading: 'Chính sách môi trường xanh và trách nhiệm xã hội doanh nghiệp',
    paragraphs: [
      'Hướng đến tương lai xanh, Ojitex (Việt Nam) áp dụng chính sách môi trường nghiêm ngặt tại toàn bộ các nhà máy: sử dụng nguồn giấy tái chế và giấy rừng trồng có kiểm soát, mực in gốc nước an toàn và keo tinh bột tự nhiên.',
      'Bên cạnh chứng nhận ISO 14001 và tiêu chuẩn SMETA, công ty thường xuyên tổ chức các hoạt động trồng cây xanh, nâng cao nhận thức an toàn lao động (OAP) và gắn kết cộng đồng địa phương.',
    ],
    capabilities: [
      {
        index: '01.',
        title: 'Chính sách môi trường & giảm phát thải carbon',
        desc: 'Tối ưu hóa hơi nhiệt lò hơi, tuần hoàn nước sản xuất và mở rộng hệ thống năng lượng mặt trời tại các nhà máy trọng điểm.',
      },
      {
        index: '02.',
        title: 'Tuân thủ chuẩn mực đạo đức & an toàn SMETA',
        desc: 'Đảm bảo môi trường làm việc an toàn, minh bạch phúc lợi cho hàng trăm kỹ sư và công nhân viên trên cả nước.',
      },
      {
        index: '03.',
        title: 'Kinh tế tuần hoàn trong thu hồi phế liệu giấy',
        desc: '100% giấy biên cắt và phế phẩm trong quá trình tạo sóng được thu gom tái chế khép kín quay trở lại chu trình sản xuất giấy công nghiệp.',
      },
    ],
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'rsc-high-tech-print',
    name: 'Sản Phẩm In Công Nghệ Cao RSC',
    category: 'Thùng Carton RSC & Wrap Around',
    fluteGroup: 'Sóng B / C / CB',
    summary: 'Thùng đối khẩu thông dụng (Regular Slotted Container) ứng dụng công nghệ in Flexo sắc nét, đáp ứng tiêu chuẩn nhận diện thương hiệu khắt khe cho thực phẩm, đồ uống và FMCG.',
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
    summary: 'Giải pháp bao bì chuyên dụng ôm khít sản phẩm, tối ưu không gian lưu trữ và tăng tốc độ đóng gói trên dây chuyền đóng hộp tự động công suất lớn.',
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
    summary: 'Cung ứng đầy đủ 8 biên dạng tấm sóng gợn sóng từ sóng E siêu mịn đến sóng đôi AA/AB siêu chịu lực, đáp ứng linh hoạt mọi yêu cầu gia công và lót hàng.',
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
    summary: 'Thiết kế bế khuôn tích hợp đường xé sẵn giúp chuyển đổi nhanh từ thùng vận chuyển sang kệ trưng bày bắt mắt tại siêu thị và chuỗi bán lẻ.',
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
    summary: 'Hệ thống vách ngăn, thanh gia cố và khay định hình bằng bìa carton thay thế mút xốp, bảo vệ an toàn linh kiện điện tử và phụ tùng cơ khí.',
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
    summary: 'Dòng sản phẩm tối ưu vòng đời môi trường sử dụng sợi giấy tái chế có kiểm soát, mực gốc nước và thiết kế giảm thiểu khối lượng vật liệu dư thừa.',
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
];

export const LEADERSHIP_TEAM: TeamMember[] = [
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
];

export const FACILITY_BRANCHES: FacilityBranch[] = [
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
];

export const NEWS_ARTICLES: NewsArticle[] = [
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
];
