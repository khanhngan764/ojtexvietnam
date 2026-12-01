import type { AppLanguage } from '../context/LanguageContext';
import type {
  FacilityBranch,
  NewsArticle,
  ProductItem,
  TeamMember,
} from './ojitextData';

export function getGoogleMapsUrl(coordinatesLabel: string, fallbackAddress: string): string {
  const nums = coordinatesLabel.match(/\d+(?:\.\d+)?/g);
  if (nums && nums.length >= 2) {
    return `https://www.google.com/maps/search/?api=1&query=${nums[0]},${nums[1]}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fallbackAddress)}`;
}

export interface FluteSpecRow {
  code: string;
  wallTypeVi: string;
  wallTypeEn: string;
  thicknessMm: string;
  pitchCountPer30cm: string;
  cushionLevelVi: string;
  cushionLevelEn: string;
  printLevelVi: string;
  printLevelEn: string;
  usageVi: string;
  usageEn: string;
}

export const FLUTE_COMPARISON_ROWS: FluteSpecRow[] = [
  {
    code: 'A',
    wallTypeVi: '3 lớp (Sóng đơn)',
    wallTypeEn: '3-Ply (Single Wall)',
    thicknessMm: '4.5 – 5.0',
    pitchCountPer30cm: '34 ± 2',
    cushionLevelVi: 'Đệm va đập cao',
    cushionLevelEn: 'High cushioning',
    printLevelVi: 'Tiêu chuẩn Flexo',
    printLevelEn: 'Standard Flexo',
    usageVi: 'Hàng dễ vỡ, nông sản, thiết bị gia dụng nhẹ',
    usageEn: 'Fragile items, produce, light home appliances',
  },
  {
    code: 'B',
    wallTypeVi: '3 lớp (Sóng đơn)',
    wallTypeEn: '3-Ply (Single Wall)',
    thicknessMm: '2.5 – 3.0',
    pitchCountPer30cm: '50 ± 2',
    cushionLevelVi: 'Chịu nén bề mặt tốt',
    cushionLevelEn: 'High flat-crush',
    printLevelVi: 'Sắc nét, phù hợp Wrap Around',
    printLevelEn: 'Crisp print, Wrap Around ready',
    usageVi: 'Đồ uống, thực phẩm đóng lon, đóng gói tự động',
    usageEn: 'Beverages, canned food, high-speed auto packing',
  },
  {
    code: 'C',
    wallTypeVi: '3 lớp (Sóng đơn)',
    wallTypeEn: '3-Ply (Single Wall)',
    thicknessMm: '3.5 – 4.0',
    pitchCountPer30cm: '40 ± 2',
    cushionLevelVi: 'Cân bằng nén & đệm',
    cushionLevelEn: 'Balanced compression & cushion',
    printLevelVi: 'Flexo đa sắc rõ nét',
    printLevelEn: 'Sharp multi-color Flexo',
    usageVi: 'Thùng RSC đa dụng, hàng tiêu dùng & logistics',
    usageEn: 'All-purpose RSC cartons, FMCG & general logistics',
  },
  {
    code: 'E',
    wallTypeVi: '3 lớp (Sóng mịn)',
    wallTypeEn: '3-Ply (Micro Flute)',
    thicknessMm: '1.1 – 1.6',
    pitchCountPer30cm: '94 ± 4',
    cushionLevelVi: 'Độ cứng vách chính xác',
    cushionLevelEn: 'Crisp die-cut rigidity',
    printLevelVi: 'Bề mặt mịn, in Offset / Flexo HD',
    printLevelEn: 'Smooth face for Offset / HD Flexo',
    usageVi: 'Hộp trưng bày Easy Display, mỹ phẩm, linh kiện nhỏ',
    usageEn: 'Easy Display trays, cosmetics, compact electronics',
  },
  {
    code: 'AA',
    wallTypeVi: '5 lớp (Sóng đôi)',
    wallTypeEn: '5-Ply (Double Wall)',
    thicknessMm: '9.0 – 10.0',
    pitchCountPer30cm: '34 + 34',
    cushionLevelVi: 'Hấp thụ xung lực cực đại',
    cushionLevelEn: 'Maximum shock absorption',
    printLevelVi: 'Ký hiệu vận chuyển công nghiệp',
    printLevelEn: 'Industrial shipping marks',
    usageVi: 'Máy móc chính xác, linh kiện ô tô, hàng nặng xuất khẩu',
    usageEn: 'Precision machinery, automotive parts, heavy exports',
  },
  {
    code: 'AB',
    wallTypeVi: '5 lớp (Sóng đôi)',
    wallTypeEn: '5-Ply (Double Wall)',
    thicknessMm: '7.0 – 8.0',
    pitchCountPer30cm: '34 + 50',
    cushionLevelVi: 'Xếp chồng container cao',
    cushionLevelEn: 'High container stacking',
    printLevelVi: 'In Flexo trực tiếp sắc nét',
    printLevelEn: 'Clean outer-wall Flexo print',
    usageVi: 'Điện tử xuất khẩu, may mặc, kiện hàng vận tải biển',
    usageEn: 'Export electronics, apparel, ocean freight cartons',
  },
  {
    code: 'CB',
    wallTypeVi: '5 lớp (Sóng đôi)',
    wallTypeEn: '5-Ply (Double Wall)',
    thicknessMm: '6.0 – 7.0',
    pitchCountPer30cm: '40 + 50',
    cushionLevelVi: 'Bền nén & tiết kiệm thể tích',
    cushionLevelEn: 'Strong BCT & space-efficient',
    printLevelVi: 'Phẳng mịn, dễ chạy máy tự động',
    printLevelEn: 'Flat surface for automated lines',
    usageVi: 'Thực phẩm xuất khẩu, hóa mỹ phẩm, linh kiện FDI',
    usageEn: 'Export food, home care, FDI component shipments',
  },
  {
    code: 'EB',
    wallTypeVi: '5 lớp (Sóng mịn đôi)',
    wallTypeEn: '5-Ply (Fine Double Wall)',
    thicknessMm: '3.6 – 4.6',
    pitchCountPer30cm: '94 + 50',
    cushionLevelVi: 'Cứng chắc nhưng mỏng gọn',
    cushionLevelEn: 'Rigid yet slim profile',
    printLevelVi: 'Thẩm mỹ cao cho điểm bán lẻ',
    printLevelEn: 'High-impact retail presentation',
    usageVi: 'Multi Mode Display, thiết bị gia dụng & thương mại điện tử',
    usageEn: 'Multi Mode Display, appliances & e-commerce boxes',
  },
];

export interface CertFacilityRow {
  facilityVi: string;
  facilityEn: string;
  regionVi: string;
  regionEn: string;
  iso9001: string;
  iso14001: string;
  smeta: string;
  fscCoc: string;
}

export const CERT_FACILITY_MATRIX: CertFacilityRow[] = [
  {
    facilityVi: 'Nhà máy Biên Hòa II (Trụ sở chính)',
    facilityEn: 'Bien Hoa II Plant (Headquarters)',
    regionVi: 'Đồng Nai',
    regionEn: 'Dong Nai',
    iso9001: 'ISO 9001:2015',
    iso14001: 'ISO 14001:2015',
    smeta: 'SMETA 4-Pillar',
    fscCoc: 'FSC-COC',
  },
  {
    facilityVi: 'Chi nhánh Nhà máy Long Thành',
    facilityEn: 'Long Thanh Branch Plant',
    regionVi: 'Đồng Nai',
    regionEn: 'Dong Nai',
    iso9001: 'ISO 9001:2015',
    iso14001: 'ISO 14001:2015',
    smeta: 'SMETA 4-Pillar',
    fscCoc: 'FSC-COC',
  },
  {
    facilityVi: 'Chi nhánh Nhà máy Bình Dương (VSIP II-A)',
    facilityEn: 'Binh Duong Branch Plant (VSIP II-A)',
    regionVi: 'Bình Dương',
    regionEn: 'Binh Duong',
    iso9001: 'ISO 9001:2015',
    iso14001: 'ISO 14001:2015',
    smeta: 'SMETA 4-Pillar',
    fscCoc: 'FSC-COC',
  },
  {
    facilityVi: 'Hệ thống Miền Trung & Hải Phòng (KCN Nomura)',
    facilityEn: 'Central & Hai Phong Network (Nomura IP)',
    regionVi: 'Hải Phòng & Miền Trung',
    regionEn: 'Hai Phong & Central',
    iso9001: 'ISO 9001:2015',
    iso14001: 'ISO 14001:2015',
    smeta: 'Oji Group Standards',
    fscCoc: 'FSC-COC',
  },
];

export const COOPERATION_STEPS_EN = [
  {
    step: '01.',
    title: 'Site audit & specification intake',
    description:
      'Review product dimensions, transit environment, pallet stacking loads, and automated packing line tolerances at your facility.',
  },
  {
    step: '02.',
    title: 'CAD structural design & 24h sample',
    description:
      'Engineers simulate optimal flute geometry (Saving Cost / Easy Display) and produce physical CAD cut samples for direct line trials.',
  },
  {
    step: '03.',
    title: 'JIS/ASTM physical lab testing',
    description:
      'Verify Edge Crush Test (ECT), Box Compression (BCT), moisture stability, and water-based ink crispness before mass production.',
  },
  {
    step: '04.',
    title: 'Production & Just-In-Time delivery',
    description:
      'Dispatch from the nearest facility across Bien Hoa, Long Thanh, Binh Duong, and Hai Phong to keep your line running seamlessly.',
  },
];

export const INDUSTRIES_SERVED_EN = [
  {
    name: 'Electronics & Precision Components',
    detail: '5–7 ply cartons and molded paperboard cushions replacing EPS foam against shock and static.',
  },
  {
    name: 'Food & Beverage (FMCG)',
    detail: 'High-speed Wrap Around cartons, Easy Display retail trays, and safe water-based inks.',
  },
  {
    name: 'Apparel & Footwear Exports',
    detail: 'Moisture-resistant RSC shipping cartons optimized for full-container pallet loading.',
  },
  {
    name: 'Cosmetics & Modern Retail',
    detail: 'Offset laminated cartons and fine E/EB flutes with crisp brand shelf presentation.',
  },
];

export const CORE_VALUES_EN = [
  'Responsibility',
  'Innovation',
  'Cooperation',
  'Sustainability',
  'Discipline',
  'Integrity',
];

export const SOLUTIONS_EN: Record<
  string,
  {
    title: string;
    summary: string;
    benefitMetric: string;
    industries: string;
    structureNote: string;
  }
> = {
  'easy-display': {
    title: 'Rapid Shelf-Ready Retail Display',
    summary:
      'Precision-engineered perforation lines convert transit cartons directly into clean supermarket display trays in a single tear motion.',
    benefitMetric: 'Cuts supermarket & convenience store shelf-stocking time by 40%',
    industries: 'Packaged Food · Beverages · Fast-Moving Consumer Goods (FMCG)',
    structureNote: 'Uses smooth B or E flute profiles while retaining tray wall rigidity after opening.',
  },
  'saving-cost': {
    title: 'Paper Grade & Freight Optimization',
    summary:
      'Recalculating internal box ratios and flute combinations lowers pulp consumption and maximizes pallet fill inside export containers.',
    benefitMetric: 'Reduces total packaging material & logistics freight costs by 10% – 15%',
    industries: 'Export Apparel · Processed Agriculture · E-Commerce Fulfillment',
    structureNote: 'JIS-calibrated BCT simulation preserves stacking strength at lighter paper basis weights.',
  },
  'innovative-design': {
    title: 'Plastic-Free Protective Cushioning',
    summary:
      'Multi-point die-cut corrugated inserts absorb drop shocks and replace EPS foam blocks for electronics and home appliances.',
    benefitMetric: '100% recyclable fiber · Meets EU & Japan drop-test export standards',
    industries: 'Electronics Components · Home Appliances · Precision Parts',
    structureNote: 'Stores flat prior to assembly, saving up to 55% of customer warehouse floor space.',
  },
  'efficient-display': {
    title: 'Maximized Brand Shelf Visibility',
    summary:
      'Angled display cutouts combined with high-definition Flexo printing elevate retail shelf presence and shopper legibility.',
    benefitMetric: 'Increases eye-level brand facing area by 28% in modern trade aisles',
    industries: 'Cosmetics · Confectionery · Household Care',
    structureNote: 'Pairs fine E-flute flatness with scuff-resistant coated white top liner.',
  },
  'efficient-packing': {
    title: 'High-Speed Line & Container Fit',
    summary:
      'Precision Wrap Around blanks and ±0.5 mm tolerance RSC cartons run smoothly on automated packers while maximizing pallet density.',
    benefitMetric: 'Boosts packing line throughput by 25% and minimizes container void space',
    industries: 'Beverage Bottling · Food Processing · Home & Personal Care',
    structureNote: 'Board flatness and score depth are tightly controlled on automated corrugators.',
  },
  'multi-mode-display': {
    title: 'Flexible Multi-Orientation Packaging',
    summary:
      'One structural die-cut supports vertical, horizontal, or tiered tower merchandising depending on retail floor layout.',
    benefitMetric: 'Delivers 3 retail display orientations using 1 single cutting die',
    industries: 'Modern Retail Chains · Promotional Displays · Corporate Gifting',
    structureNote: 'Smart interlocking tabs assemble securely without secondary adhesive tape.',
  },
};

export const HISTORY_MILESTONES_EN = [
  {
    year: '2000',
    title: 'Established Ojitex (Vietnam) Co., Ltd.',
    description:
      'Opened our first corrugated plant in Bien Hoa II Industrial Park, Dong Nai, bringing Japanese JIS packaging technology to Vietnam.',
  },
  {
    year: '2008',
    title: 'Binh Duong & Central Region Expansion',
    description:
      'Launched operations at VSIP II-A Binh Duong and Central distribution hubs to serve fast-growing FDI manufacturing clusters.',
  },
  {
    year: '2016',
    title: 'Long Thanh Plant & ISO/SMETA Alignment',
    description:
      'Commissioned export-focused Long Thanh plant near deep-water ports while unifying ISO 9001, ISO 14001, and SMETA certifications.',
  },
  {
    year: '2026',
    title: 'Green Transition & Plastic-Free Packaging',
    description:
      'Integrated rooftop solar arrays and rolled out molded paperboard cushions replacing EPS foam for global export partners.',
  },
];

export const ABOUT_TABS_EN = [
  {
    id: 'overview',
    label: 'Overview & Heritage',
    heading: 'Over 150 years of Oji Holdings Japan paper & packaging heritage in Vietnam',
    paragraphs: [
      'Ojitex (Vietnam) Co., Ltd. is a 100% Japanese-owned enterprise under Oji Holdings Corporation — Japan’s premier paper and packaging group. Established in Vietnam in 2000, Ojitex operates corrugated board plants, Offset box facilities, and regional hubs nationwide.',
      'Our mission is to lead corrugated packaging solutions in Vietnam through environmentally responsible products guided by 6 core values: Responsibility · Innovation · Cooperation · Sustainability · Discipline · Integrity.',
    ],
    capabilities: [
      {
        index: '01.',
        title: 'Innovative Structural Packaging Design',
        desc: 'Dedicated structural engineers in Bien Hoa and regional plants design custom Easy Display, Saving Cost, and Wrap Around formats.',
      },
      {
        index: '02.',
        title: 'Nationwide Corrugated & Offset Network',
        desc: 'Connected operations across Bien Hoa II, Long Thanh, Binh Duong, Central Vietnam, and Hai Phong ensure dependable Just-In-Time delivery.',
      },
      {
        index: '03.',
        title: 'International Quality & Ethical Compliance',
        desc: 'Unified governance under ISO 9001, ISO 14001, and SMETA ethical trade audits trusted by global multinational supply chains.',
      },
    ],
  },
  {
    id: 'capacity',
    label: 'Capacity & Flute Tech',
    heading: 'Precision manufacturing across 8 flute grades: A, AA, AB, B, C, CB, E, and EB',
    paragraphs: [
      'High-speed automated corrugators paired with multi-color Flexo presses and flatbed die-cutters produce everything from everyday RSC boxes to heavy-duty 5–7 ply industrial containers.',
      'Every production batch undergoes Japanese-standard Edge Crush (ECT), Box Compression (BCT), burst strength, and ink-adhesion verification before dispatch.',
    ],
    capabilities: [
      {
        index: '01.',
        title: 'High-Definition Flexo Printing on RSC',
        desc: 'Delivers sharp brand graphics, GS1 barcodes, and logistics markings on both Kraft brown and white top liners.',
      },
      {
        index: '02.',
        title: 'Automated Wrap Around Blanks',
        desc: 'Tight creasing accuracy cuts board waste by up to 15% and synchronizes seamlessly with high-speed case packers.',
      },
      {
        index: '03.',
        title: 'Plastic-Free Industrial Partitioning',
        desc: 'Die-cut paperboard trays and dividers help electronics, apparel, and food manufacturers eliminate single-use plastics.',
      },
    ],
  },
  {
    id: 'sustainability',
    label: 'Sustainability & SMETA',
    heading: 'Green environmental stewardship and corporate social accountability',
    paragraphs: [
      'Committed to a greener future, Ojitex (Vietnam) enforces strict plant environmental standards using responsibly sourced recycled fibers, water-based inks, and natural starch adhesives.',
      'Alongside ISO 14001 and SMETA compliance, our teams regularly run tree-planting initiatives, Occupational Safety (OAP) briefings, and local community engagement.',
    ],
    capabilities: [
      {
        index: '01.',
        title: 'Carbon Reduction & Clean Energy',
        desc: 'Steam recovery optimization, closed-loop water treatment, and expanding rooftop solar power across flagship plants.',
      },
      {
        index: '02.',
        title: 'SMETA Ethical & Safety Governance',
        desc: 'Ensuring safe working conditions and transparent employee welfare across more than 850 engineers and plant staff.',
      },
      {
        index: '03.',
        title: 'Closed-Loop Fiber Circularity',
        desc: '100% of corrugator trim waste and offcuts are collected and recycled back into industrial papermaking loops.',
      },
    ],
  },
];

export const DETAILED_HISTORY_EN = [
  {
    year: '2000',
    location: 'Bien Hoa II IP, Dong Nai',
    title: 'Laying our foundation in Vietnam',
    summary:
      'Founded Ojitex (Vietnam) Co., Ltd. with 100% investment from Oji Holdings Japan, commissioning JIS-standard corrugated carton lines for pioneering FDI manufacturers.',
  },
  {
    year: '2008',
    location: 'Binh Duong & Central Region',
    title: 'Scaling across VSIP II-A & Central hubs',
    summary:
      'Launched Binh Duong production and Central logistics coordination to shorten Just-In-Time delivery lead times for electronics, beverage, and apparel clusters.',
  },
  {
    year: '2016',
    location: 'Long Thanh, Dong Nai',
    title: 'Long Thanh plant & unified ISO/SMETA governance',
    summary:
      'Expanded export packaging capacity near Cai Mep – Thi Vai deep-water ports while standardizing ISO 9001, ISO 14001, and SMETA 4-Pillar compliance.',
  },
  {
    year: '2021',
    location: 'Hai Phong & Affiliated Network',
    title: 'Completing North–Central–South supply coverage',
    summary:
      'Connected Northern manufacturing at Nomura Hai Phong IP alongside affiliate United Packaging Co., Ltd., securing multi-region supply resilience.',
  },
  {
    year: '2026',
    location: 'Ojitex Vietnam System-Wide',
    title: '25+ Years Green Legacy & Plastic-Free Era',
    summary:
      'Deploying rooftop solar arrays and scaling our R&D design center around 6 structural solutions (Easy Display, Saving Cost, Innovative Design) and molded fiber inserts.',
  },
];

export const DETAILED_CORE_VALUES_EN = [
  {
    index: '01.',
    name: 'Responsibility',
    subtitle: 'Ownership & Commitment',
    description:
      'Unwavering accountability for every order, technical tolerance, and workplace safety across corrugating and logistics.',
    practice: 'Regular OAP safety audits and 100% pre-shipment quality verification.',
  },
  {
    index: '02.',
    name: 'Innovation',
    subtitle: 'Innovative Packaging',
    description:
      'Continuous structural R&D to trim board weight, elevate retail shelf display, and replace single-use plastics.',
    practice: 'Applying 6 Oji Holdings structural methods with 24-hour CAD prototyping.',
  },
  {
    index: '03.',
    name: 'Cooperation',
    subtitle: 'Japan–Vietnam Synergy',
    description:
      'Close collaboration among Japanese advisors, Vietnamese engineers, and client plant teams to solve line-level challenges.',
    practice: 'Coordinated Just-In-Time scheduling across 6 nationwide manufacturing facilities.',
  },
  {
    index: '04.',
    name: 'Sustainability',
    subtitle: 'Green Legacy',
    description:
      'Anchoring growth in environmental care via controlled recycled fibers, water-based inks, starch glues, and clean energy.',
    practice: '100% closed-loop trim recycling and annual Oji Group tree-planting programs.',
  },
  {
    index: '05.',
    name: 'Discipline',
    subtitle: 'Kaizen Precision',
    description:
      'Strict 5S and Kaizen execution maintaining board flatness, ±0.5 mm creasing tolerance, and 99.4% on-time delivery.',
    practice: 'Standardized 7%–9% board moisture control and JIS-calibrated BCT/ECT targets.',
  },
  {
    index: '06.',
    name: 'Integrity',
    subtitle: 'Ethical Integrity',
    description:
      'Full transparency on paper basis weight, raw material origin, and ethical governance for clients, suppliers, and communities.',
    practice: 'Full adherence to international SMETA ethical trade auditing standards.',
  },
];

export const CERTIFICATIONS_EN = [
  {
    code: 'ISO 9001:2015',
    title: 'International Quality Management System',
    scope: 'Applies to structural design, A–EB corrugated sheets, RSC cartons, and Offset packaging.',
    body: 'Enforces ±0.5 mm die-cut tolerance, board moisture stability, and verified box compression prior to dispatch.',
    metrics: 'Tolerance ±0.5 mm · JIS/ASTM Verified',
  },
  {
    code: 'ISO 14001:2015',
    title: 'Environmental Management System',
    scope: 'Implemented across Bien Hoa II, Long Thanh, Binh Duong, and Northern plants.',
    body: 'Optimizes steam recovery, closed-loop wastewater treatment, water-based inks, and natural starch adhesives.',
    metrics: '100% Closed-Loop Fiber Recycling',
  },
  {
    code: 'SMETA 4-Pillar',
    title: 'Ethical Trade & Workplace Safety Audit',
    scope: 'Audited via Sedex across 4 pillars: Labor Standards, Health & Safety, Environment, and Business Ethics.',
    body: 'Satisfies stringent vendor compliance requirements of Japanese, European, and North American multinationals.',
    metrics: 'OAP Workplace Safety Culture',
  },
  {
    code: 'FSC-COC',
    title: 'Chain of Custody Certification',
    scope: 'Verifies pulp and kraft liner sourcing from responsibly managed and certified forestry supply chains.',
    body: 'Enables export customers to trace and substantiate sustainable packaging credentials across global markets.',
    metrics: 'Traceable Responsible Kraft Supply',
  },
];

export const QUALITY_TESTING_EN = [
  {
    parameter: 'Edge Crush Test (ECT)',
    standard: 'JIS Z 0403 / ASTM D2808',
    purpose: 'Measures vertical column strength of corrugated board walls under warehouse stacking loads.',
  },
  {
    parameter: 'Box Compression Test (BCT)',
    standard: 'JIS Z 0212',
    purpose: 'Verifies maximum top-load resistance of finished cartons during container transit.',
  },
  {
    parameter: 'Bursting Strength',
    standard: 'JIS P 8112 / Mullen Test',
    purpose: 'Evaluates Kraft fiber toughness against puncture and sudden mechanical impact.',
  },
  {
    parameter: 'Moisture & Board Flatness',
    standard: 'Oji Group Internal Spec (7% – 9%)',
    purpose: 'Ensures jam-free feeding on high-speed automated Wrap Around and case-erecting lines.',
  },
];

export const PRODUCT_CATEGORY_EN: Record<ProductItem['category'], string> = {
  'Thùng Carton RSC & Wrap Around': 'RSC & Wrap Around Cartons',
  'Tấm Sóng Kỹ Thuật': 'Technical Corrugated Sheets',
  'Bao Bì Trưng Bày & Sáng Tạo': 'Display & Creative Packaging',
  'Giải Pháp Xanh Bền Vững': 'Sustainable Green Solutions',
};

export const FLUTE_GROUP_EN: Record<ProductItem['fluteGroup'], string> = {
  'Sóng A / AA / AB': 'A / AA / AB Flutes',
  'Sóng B / C / CB': 'B / C / CB Flutes',
  'Sóng E / EB': 'E / EB Micro Flutes',
};

const PRODUCTS_EN_MAP: Record<
  string,
  {
    name: string;
    summary: string;
    specs: string;
    technicalDetails: ProductItem['technicalDetails'];
  }
> = {
  'rsc-high-tech-print': {
    name: 'High-Precision Flexo RSC Cartons',
    summary:
      'Regular Slotted Containers featuring high-definition Flexo graphics crafted for strict brand consistency across food, beverage, and FMCG exports.',
    specs: 'B / C / BC Flutes · Multi-color Flexo · Precision creasing',
    technicalDetails: {
      fluteStructure: '3-Ply (B, C, E flutes) or 5-Ply (AB, BC, CB double-wall)',
      gsmRange: '125 gsm – 250 gsm Japanese-grade Brown / White Kraft liner',
      compression: 'JIS-calibrated Box Compression (BCT) & Edge Crush (ECT) testing',
      printing: 'Crisp water-based Flexo inks, GS1 barcodes & moisture barrier coating',
      applications: 'Packaged food, beverages, fast-moving consumer goods & e-commerce',
      certifications: 'ISO 9001 · ISO 14001 · SMETA',
    },
  },
  'wrap-around-carton': {
    name: 'Automated Wrap Around Cartons',
    summary:
      'Tight-fitting structural blanks engineered to reduce board usage, save pallet space, and synchronize with high-speed automated case packers.',
    specs: 'Material saving · High-speed auto packing · Vibration resistant',
    technicalDetails: {
      fluteStructure: 'Uniform-caliper B, C, or E flute with ±0.5 mm die-cut tolerance',
      gsmRange: '140 gsm – 220 gsm high-stiffness liners tuned for Wrap Around machines',
      compression: 'Snug product wrap improves unitized pallet stability in transit',
      printing: 'Direct Flexo graphics with optical sensor alignment marks',
      applications: 'Dairy packs, beverages, canned goods & high-volume consumer lines',
      certifications: 'ISO 9001 · ISO 14001 · Food-contact compliant outer pack',
    },
  },
  'corrugated-flute-sheets': {
    name: 'Technical Corrugated Sheets (A, AA, AB, B, C, CB, E, EB)',
    summary:
      'Full 8-profile sheet lineup ranging from ultra-fine E flute to heavy-duty AA/AB double wall for converting, layering, and pallet protection.',
    specs: '8 Flute grades A / AA / AB / B / C / CB / E / EB · Controlled flatness',
    technicalDetails: {
      fluteStructure: 'Single-wall (A, B, C, E) and heavy-duty double-wall (AA, AB, CB, EB)',
      gsmRange: '105 gsm – 300 gsm customizable liner and fluting medium weights',
      compression: 'Controlled 7% – 9% board moisture preventing warp on Offset/die-cut lines',
      printing: 'Flat calibrated blanks ready for Flexo, Offset lamination, or slotting',
      applications: 'Pallet layer pads, bin dividers, custom die-cut boxes & industrial protection',
      certifications: 'ISO 9001 · ISO 14001',
    },
  },
  'easy-display-solutions': {
    name: 'Easy Display & Multi Mode Retail Cartons',
    summary:
      'Perforated shelf-ready structures that convert shipping cartons into clean retail display trays across supermarkets and convenience chains.',
    specs: 'Easy Display · Efficient Display · Multi Mode Display',
    technicalDetails: {
      fluteStructure: 'E, B, or EB flute with calibrated manual tear-away perforations',
      gsmRange: '125 gsm – 200 gsm coated white top liner for crisp retail branding',
      compression: 'Retains clean shelf-tray rigidity after protective hood removal',
      printing: 'High-resolution Flexo or full-bleed Offset lamination',
      applications: 'Modern supermarkets, convenience stores & promotional floor displays',
      certifications: 'ISO 9001 · SMETA',
    },
  },
  'industrial-export-cushion': {
    name: 'Plastic-Free Export Cushioning & Dividers',
    summary:
      'Die-cut corrugated partitions, corner posts, and molded paperboard inserts replacing EPS foam for electronics and precision parts.',
    specs: 'Saving Cost · EPS foam replacement · ISPM-15 fumigation free',
    technicalDetails: {
      fluteStructure: 'Multi-folded AB/BC double-wall shock-absorbing rib geometry',
      gsmRange: '175 gsm – 275 gsm moisture-resistant virgin & long-fiber Kraft',
      compression: 'Drop-test and vibration validated for long-haul ocean export freight',
      printing: 'Part ID coding and visual assembly indicators printed directly on inserts',
      applications: 'Electronics, automotive components, precision machinery & FDI exports',
      certifications: 'ISO 9001 · ISO 14001 · Phytosanitary exempt',
    },
  },
  'green-packaging-fsc': {
    name: 'Sustainable FSC & Eco Offset Packaging',
    summary:
      'Lifecycle-optimized packaging crafted with controlled recycled fiber, water-based inks, and zero-waste lightweight engineering.',
    specs: '100% Recyclable · Water-based ink · Reduced carbon footprint',
    technicalDetails: {
      fluteStructure: 'E / B / EB structures maximizing strength-to-weight efficiency',
      gsmRange: '110 gsm – 190 gsm recycled and certified sustainable plantation fibers',
      compression: 'Meets green procurement mandates of EU, US, and Japanese retailers',
      printing: 'Heavy-metal-free water-based inks and biodegradable starch adhesives',
      applications: 'Export garments, organic foods & eco-conscious retail brands',
      certifications: 'ISO 14001 · SMETA · Oji Group Environmental Charter',
    },
  },
};

export function localizeProduct(product: ProductItem, language: AppLanguage): ProductItem {
  if (language === 'vi') return product;
  const tr = PRODUCTS_EN_MAP[product.id];
  if (!tr) return product;
  return {
    ...product,
    name: tr.name,
    summary: tr.summary,
    specs: tr.specs,
    technicalDetails: tr.technicalDetails,
  };
}

const TEAM_EN_MAP: Record<
  string,
  Pick<TeamMember, 'name' | 'role' | 'department' | 'experience' | 'bio'>
> = {
  'ban-giam-doc-ojitex': {
    name: 'Ojitex Vietnam Executive Board',
    role: 'Japanese Technology Transfer Leadership',
    department: 'Bien Hoa II Headquarters',
    experience: 'Over 25 years of sustainable growth in Vietnam since 2000',
    bio: 'Japanese and Vietnamese executives under Oji Holdings directing plant expansion, technical governance, and nationwide quality consistency.',
  },
  'trung-tam-thiet-ke-sang-tao': {
    name: 'Innovative Packaging Design Studio',
    role: 'Easy Display & Wrap Around Structural Specialists',
    department: 'Research & Development Center',
    experience: 'Deep optimization of packaging costs and packing line efficiency',
    bio: 'Engineers Saving Cost, Innovative Design, and paperboard cushioning solutions to replace plastic foam and elevate retail display.',
  },
  'khoi-quan-ly-chat-luong': {
    name: 'Quality & Environmental Assurance',
    role: 'ISO 9001 · ISO 14001 · SMETA Governance',
    department: 'Quality Assurance Division',
    experience: 'End-to-end inspection from raw paper rolls to finished cartons',
    bio: 'Operates physical testing laboratories across A, AA, AB, B, C, CB, E, and EB flute lines while upholding SMETA ethical standards.',
  },
  'khoi-san-xuat-bien-hoa': {
    name: 'Corrugated & Offset Operations',
    role: 'High-Speed Corrugator & Flexo Engineering',
    department: 'Nationwide Plant Operations',
    experience: 'Japanese Kaizen shop-floor discipline & on-time delivery',
    bio: 'Manages precision RSC cartons, Offset laminated boxes, and custom board converting for major industrial zones.',
  },
  'ban-an-toan-oap': {
    name: 'Occupational Safety Committee (OAP)',
    role: 'Zero-Accident Culture & Green Workplaces',
    department: 'Safety & People Welfare',
    experience: 'Scheduled OAP safety officer reviews across every plant',
    bio: 'Strengthens shop-floor safety discipline, traffic awareness training, and employee wellbeing across all regions.',
  },
  'khoi-tu-van-khach-hang': {
    name: 'Supply Chain Solutions Desk',
    role: 'Serving Electronics, FMCG & Apparel Partners',
    department: 'Commercial & Technical Support',
    experience: 'Responsive on-site support across South, Central & North Vietnam',
    bio: 'Partners with procurement and packaging engineers to deliver rapid 24-hour samples and synchronized Just-In-Time schedules.',
  },
};

export function localizeTeamMember(member: TeamMember, language: AppLanguage): TeamMember {
  if (language === 'vi') return member;
  const tr = TEAM_EN_MAP[member.id];
  return tr ? { ...member, ...tr } : member;
}

const BRANCHES_EN_MAP: Record<
  string,
  Pick<FacilityBranch, 'name' | 'region' | 'role' | 'address' | 'capacity'>
> = {
  'bien-hoa': {
    name: 'Headquarters & Bien Hoa II Plant',
    region: 'Southern Vietnam · Dong Nai',
    role: 'Corporate HQ & flagship corrugated packaging complex',
    address: 'No. 12, Road 9A, Bien Hoa II IP, Long Binh Tan Ward, Bien Hoa, Dong Nai',
    capacity: '3–7 ply corrugated carton lines & innovative CAD design center',
  },
  'long-thanh': {
    name: 'Long Thanh Branch Plant',
    region: 'Southern Vietnam · Dong Nai',
    role: 'Industrial & export packaging manufacturing hub',
    address: 'Lot H, Loc An - Binh Son IP, Long Thanh District, Dong Nai',
    capacity: 'Rapid fulfillment for deep-water export ports & eastern industrial parks',
  },
  'binh-duong': {
    name: 'Binh Duong Branch Plant',
    region: 'Southern Vietnam · Binh Duong',
    role: 'Agile supply plant for key manufacturing corridor',
    address: 'No. 26, Road 27, VSIP II-A IP, Tan Uyen City, Binh Duong',
    capacity: 'Dedicated capacity for electronics, beverage, food & FMCG factories',
  },
  'mien-trung-bac': {
    name: 'Central Branch & Northern Network',
    region: 'Central & Northern Vietnam',
    role: 'Nationwide distribution & affiliated manufacturing hubs',
    address: 'Central Regional Office & Ojitex Plant at Nomura Hai Phong IP',
    capacity: 'Synchronized multi-region supply chain including United Packaging affiliate',
  },
};

export function localizeBranch(branch: FacilityBranch, language: AppLanguage): FacilityBranch {
  if (language === 'vi') return branch;
  const tr = BRANCHES_EN_MAP[branch.id];
  return tr ? { ...branch, ...tr } : branch;
}

export const NEWS_CATEGORY_EN: Record<NewsArticle['category'], string> = {
  'Sự kiện & Triển lãm': 'Events & Exhibitions',
  'Phát triển bền vững': 'Sustainability',
  'Văn hóa doanh nghiệp': 'Corporate Culture',
};

const NEWS_EN_MAP: Record<
  string,
  Pick<NewsArticle, 'title' | 'readTime' | 'excerpt' | 'content'>
> = {
  'trien-lam-bao-bi-sang-tao-ben-vung': {
    title: 'Ojitex Vietnam showcases 6 innovative and sustainable packaging solutions',
    readTime: '4 min read',
    excerpt:
      'At the packaging exhibition, Ojitex presented Easy Display, Saving Cost, Wrap Around cartons, and plastic-free fiber cushions to FDI partners.',
    content: [
      'Focused on supply chain optimization and eliminating plastic packaging waste, Ojitex (Vietnam) presented its complete suite of 6 innovative packaging concepts: Easy Display, Saving Cost, Innovative Design, Efficient Display, Efficient Packing, and Multi Mode Display.',
      'Live carton prototypes demonstrated faster retail shelf replenishment alongside durable drop-tested fiber inserts capable of replacing traditional EPS plastic foam.',
      'The showcase highlights Ojitex’s ongoing transfer of Japanese packaging R&D from Oji Holdings Group directly into local Vietnamese production.',
    ],
  },
  'le-trong-cay-ky-niem-tap-doan-oji': {
    title: 'Oji Group Anniversary Tree Planting — Advancing Green Stewardship',
    readTime: '3 min read',
    excerpt:
      'Leadership and plant teams across all branches planted new greenbelts around industrial campuses in support of our environmental charter.',
    content: [
      'As part of annual celebrations honoring Oji Holdings Group’s heritage, Ojitex (Vietnam) employees gathered across manufacturing sites to plant shade trees and expand campus green zones.',
      'Beyond increasing industrial green cover, the initiative reinforces daily awareness of paper, water, and thermal energy conservation across every department.',
      'Alongside tree planting, Ojitex maintains strict ISO 14001 environmental governance throughout corrugating and water-based printing operations.',
    ],
  },
  'cuoc-hop-can-bo-an-toan-oap': {
    title: 'OAP Safety Officer Review & Traffic Safety Knowledge Contest',
    readTime: '3 min read',
    excerpt:
      'Internal engagement programs reinforce corrugator operating safety and safe commuting culture across our nationwide workforce.',
    content: [
      'During Q4, the Ojitex (Vietnam) Occupational Safety Committee convened its periodic OAP review to audit machine-guarding protocols across Bien Hoa, Long Thanh, and Binh Duong.',
      'Alongside technical safety drills, the interactive "Golden Bell" traffic safety quiz and annual Company Trip further strengthened teamwork, discipline, and shared care.',
    ],
  },
  'mo-rong-nang-luc-wrap-around-rsc': {
    title: 'Upgrading High-Precision RSC Printing & Automated Wrap Around Lines',
    readTime: '4 min read',
    excerpt:
      'Recalibrated board flatness and creasing controls help food and beverage bottlers boost automated packing speed and print clarity.',
    content: [
      'To support growing demand from food and beverage producers, Ojitex Vietnam completed synchronized calibration upgrades on high-precision Flexo RSC and Wrap Around carton lines.',
      'Customers can flexibly specify any of 8 flute grades—A, AA, AB, B, C, CB, E, and EB—tailored to transit load and retail display goals.',
    ],
  },
};

export function localizeNewsArticle(article: NewsArticle, language: AppLanguage): NewsArticle {
  if (language === 'vi') return article;
  const tr = NEWS_EN_MAP[article.id];
  return tr ? { ...article, ...tr } : article;
}
