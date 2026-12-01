import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { OjitexMark } from './OjitexMark';

export function Footer() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <footer className="bg-[#0F172A] text-slate-200 border-t border-slate-800">
      <div className="h-1 w-full bg-gradient-to-r from-[#274E91] via-[#4C77C2] to-[#274E91]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          <div className="md:col-span-5 space-y-3.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-xl font-bold text-white tracking-tight hover:text-[#9DB8E8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8] rounded"
            >
              <OjitexMark inverted className="w-7 h-7 shrink-0" />
              <span>Ojitex Việt Nam</span>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {isEn
                ? 'Ojitex (Vietnam) Co., Ltd. — 100% Japanese-invested enterprise under Oji Holdings Corporation. Specializing in sustainable corrugated packaging solutions.'
                : 'Công ty TNHH Ojitex (Việt Nam) — Doanh nghiệp 100% vốn đầu tư Nhật Bản trực thuộc Tập đoàn Oji Holdings Corporation. Chuyên thiết kế & sản xuất giải pháp bao bì giấy bền vững.'}
            </p>
            <p className="text-xs font-medium text-[#7FC3A5] pt-1">
              {isEn
                ? 'Certifications: ISO 9001 · ISO 14001 · SMETA · FSC-COC'
                : 'Chứng nhận: ISO 9001 · ISO 14001 · SMETA · FSC-COC'}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-sm font-semibold text-white">
              {isEn ? 'Navigation' : 'Chuyên mục'}
            </div>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link
                  to="/gioi-thieu-chung.html"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8] rounded"
                >
                  {isEn ? 'About Us' : 'Giới thiệu'}
                </Link>
              </li>
              <li>
                <Link
                  to="/san-pham"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8] rounded"
                >
                  {isEn ? 'Products & Solutions' : 'Sản phẩm & Giải pháp'}
                </Link>
              </li>
              <li>
                <Link
                  to="/nang-luc-nha-may"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8] rounded"
                >
                  {isEn ? 'Factory Capacity' : 'Năng lực nhà máy'}
                </Link>
              </li>
              <li>
                <Link
                  to="/mang-luoi-chi-nhanh"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8] rounded"
                >
                  {isEn ? 'Branch Network' : 'Mạng lưới chi nhánh'}
                </Link>
              </li>
              <li>
                <Link
                  to="/tin-tuc"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8] rounded"
                >
                  {isEn ? 'News' : 'Tin tức'}
                </Link>
              </li>
              <li>
                <Link
                  to="/lien-he"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8] rounded"
                >
                  {isEn ? 'Contact' : 'Liên hệ'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="text-sm font-semibold text-white">
              {isEn ? 'Headquarters' : 'Trụ sở chính'}
            </div>
            <div className="space-y-2.5 text-sm text-slate-300">
              <div className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#9DB8E8] mt-0.5 shrink-0" />
                <span>
                  {isEn
                    ? 'No. 12, Road 9A, Bien Hoa II Industrial Park, Long Binh Tan Ward, Bien Hoa City, Dong Nai'
                    : 'Số 12, Đường 9A, Khu công nghiệp Biên Hòa II, Phường Long Bình Tân, TP. Biên Hòa, Tỉnh Đồng Nai'}
                </span>
              </div>
              <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm tabular-nums">
                <Phone className="w-4 h-4 text-[#9DB8E8] shrink-0" />
                <a
                  href="tel:02513836128"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8] rounded"
                >
                  (0251) 3836 128
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#9DB8E8] shrink-0" />
                <a
                  href="mailto:info@ojitex.com.vn"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8] rounded"
                >
                  info@ojitex.com.vn
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            {isEn
              ? '© 2026 Ojitex (Vietnam) Co., Ltd. All rights reserved.'
              : '© 2026 Công ty TNHH Ojitex Việt Nam. Bảo lưu mọi quyền.'}
          </p>
          <span>
            {isEn
              ? 'Green packaging supply chain & Japanese industrial standards'
              : 'Chuỗi cung ứng bao bì xanh & tiêu chuẩn công nghiệp Nhật Bản'}
          </span>
        </div>
      </div>
    </footer>
  );
}
