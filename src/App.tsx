/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SiteDataProvider } from './context/SiteDataContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AboutSubPage } from './pages/AboutSubPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { TeamPage } from './pages/TeamPage';
import { NewsPage } from './pages/NewsPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

const DEFAULT_TITLE = 'Ojitex Việt Nam — Giải Pháp Bao Bì Giấy & Thùng Carton Chuẩn Nhật Bản';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (!pathname.endsWith('.html')) {
      document.title = DEFAULT_TITLE;
    }
  }, [pathname]);

  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#274E91] focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        {language === 'vi' ? 'Chuyển tới nội dung chính' : 'Skip to main content'}
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/gioi-thieu" element={<AboutPage />} />
          <Route path="/gioi-thieu-chung.html" element={<AboutSubPage section="overview" />} />
          <Route path="/gioi-thieu-chung" element={<AboutSubPage section="overview" />} />
          <Route path="/lich-su-hinh-thanh.html" element={<AboutSubPage section="history" />} />
          <Route path="/lich-su-hinh-thanh" element={<AboutSubPage section="history" />} />
          <Route path="/su-menh-tam-nhin.html" element={<AboutSubPage section="mission-vision" />} />
          <Route path="/su-menh-tam-nhin" element={<AboutSubPage section="mission-vision" />} />
          <Route path="/gia-tri-cot-loi.html" element={<AboutSubPage section="core-values" />} />
          <Route path="/gia-tri-cot-loi" element={<AboutSubPage section="core-values" />} />
          <Route path="/chung-nhan-dat-duoc.html" element={<AboutSubPage section="certifications" />} />
          <Route path="/chung-nhan-dat-duoc" element={<AboutSubPage section="certifications" />} />
          <Route path="/san-pham" element={<ProductsPage />} />
          <Route path="/san-pham/:id" element={<ProductDetailPage />} />
          <Route
            path="/nang-luc-nha-may"
            element={
              <TeamPage
                initialView="leadership"
                pageKicker={language === 'vi' ? 'Năng lực nhà máy' : 'Factory Capacity'}
                pageTitle={
                  language === 'vi'
                    ? 'Đội ngũ kỹ sư Nhật – Việt & công nghệ sản xuất chuẩn Kaizen'
                    : 'Japan–Vietnam Engineering Teams & Kaizen Manufacturing'
                }
                breadcrumbLabel={language === 'vi' ? 'Năng lực nhà máy' : 'Factory Capacity'}
              />
            }
          />
          <Route
            path="/mang-luoi-chi-nhanh"
            element={
              <TeamPage
                initialView="branches"
                pageKicker={language === 'vi' ? 'Mạng lưới chi nhánh' : 'Branch Network'}
                pageTitle={
                  language === 'vi'
                    ? 'Hệ thống 4 cụm chi nhánh · 6 nhà máy cung ứng toàn quốc'
                    : '4 Regional Clusters · 6 Nationwide Manufacturing Plants'
                }
                breadcrumbLabel={language === 'vi' ? 'Mạng lưới chi nhánh' : 'Branch Network'}
              />
            }
          />
          <Route path="/thanh-vien" element={<TeamPage />} />
          <Route path="/tin-tuc" element={<NewsPage />} />
          <Route path="/tin-tuc/:id" element={<NewsDetailPage />} />
          <Route path="/lien-he" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <SiteDataProvider>
          <BrowserRouter>
            <ScrollToTop />
            <AppShell />
          </BrowserRouter>
        </SiteDataProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
