import { useEffect, useState } from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import { getGoogleMapsUrl, localizeBranch, localizeTeamMember } from '../data/bilingualData';
import { ResilientImage } from './ResilientImage';

interface TeamSectionProps {
  initialView?: 'leadership' | 'branches';
}

export function TeamSection({ initialView = 'leadership' }: TeamSectionProps) {
  const { team, branches } = useSiteData();
  const { language } = useLanguage();
  const isEn = language === 'en';
  const [viewMode, setViewMode] = useState<'leadership' | 'branches'>(initialView);

  useEffect(() => {
    setViewMode(initialView);
  }, [initialView]);

  const localizedTeam = team.map((m) => localizeTeamMember(m, language));
  const localizedBranches = branches.map((b) => localizeBranch(b, language));

  return (
    <section id="thanh-vien" className="py-12 lg:py-20 bg-[#F4F6FA] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Segmented View Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#274E91] mb-2">
              {isEn ? 'Specialists & Branch Network' : 'Thành viên & Mạng lưới'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight text-balance">
              {isEn
                ? `Japan–Vietnam engineering teams & ${branches.length} regional clusters · 6 plants`
                : `Đội ngũ chuyên gia Nhật – Việt và hệ thống ${branches.length} cụm chi nhánh · 6 nhà máy`}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={isEn ? 'View mode' : 'Chế độ xem thành viên'}
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'leadership'}
              onClick={() => setViewMode('leadership')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] ${
                viewMode === 'leadership'
                  ? 'bg-white text-slate-900 shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isEn ? 'Leadership & Specialists' : 'Ban Lãnh Đạo & Chuyên Gia'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'branches'}
              onClick={() => setViewMode('branches')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] ${
                viewMode === 'branches'
                  ? 'bg-white text-slate-900 shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isEn
                ? `Branch Clusters (${String(branches.length).padStart(2, '0')})`
                : `Cụm Nhà Máy (${String(branches.length).padStart(2, '0')})`}
            </button>
          </div>
        </div>

        {/* Collaborative Studio Feature Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-10 bg-white border border-slate-200 rounded-xl overflow-hidden items-stretch">
          <div className="ojx-img-glare group/img relative lg:col-span-6 min-h-[260px] lg:min-h-[340px] overflow-hidden">
            <ResilientImage
              src="/src/assets/images/team_leadership_studio_1796010688622.jpg"
              alt={
                isEn
                  ? 'Vietnamese and Japanese packaging engineers collaborating on CAD sample structures'
                  : 'Đội ngũ kỹ sư bao bì Việt Nam và Nhật Bản của Ojitex Việt Nam cùng nghiên cứu mẫu thiết kế'
              }
              fallbackLabel="Ojitex Engineering Teams"
              className="w-full h-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-[1.06]"
            />
            <span aria-hidden="true" className="ojx-sheen" />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#274E91]">
              {isEn
                ? 'Kaizen Culture · 850+ Technical & Operations Staff'
                : 'Văn hóa Kaizen · Hơn 850 nhân sự kỹ thuật & vận hành'}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-2 tracking-tight text-balance">
              {isEn
                ? 'Close technical synergy between Japanese advisors and local engineers'
                : 'Hợp tác chuyên môn chặt chẽ giữa kỹ sư Nhật Bản và đội ngũ bản địa'}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
              {isEn
                ? 'Every packaging project pairs CAD structural designers, material lab inspectors, and supply chain coordinators so physical samples match your automated line tolerances 100%.'
                : 'Mỗi dự án bao bì đều có sự tham gia đồng thời của chuyên viên thiết kế kết cấu CAD, kỹ sư kiểm định vật liệu và điều phối viên chuỗi cung ứng để đảm bảo mẫu thử thực tế khớp 100% với dây chuyền đóng gói tại nhà máy khách hàng.'}
            </p>
            <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-3 gap-4">
              <div>
                <div className="font-display text-xl font-bold text-slate-900 tabular-nums">850+</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {isEn ? 'System-wide staff' : 'Nhân sự toàn hệ thống'}
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-slate-900 tabular-nums">
                  {isEn ? '99.4%' : '99,4%'}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {isEn ? 'On-time delivery' : 'Tỷ lệ giao hàng đúng hẹn'}
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-slate-900 tabular-nums">24h</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {isEn ? 'CAD sample lead time' : 'Thời gian ra mẫu thử'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Tab Content */}
        {viewMode === 'leadership' ? (
          <div
            key={`leadership-${language}`}
            className="ojx-fade-in grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {localizedTeam.map((member) => (
              <div
                key={member.id}
                className="bg-white border border-slate-200 hover:border-[#274E91]/40 hover:-translate-y-0.5 hover:shadow-md rounded-xl p-6 flex flex-col justify-between transition-all duration-200"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#274E91] text-white font-display font-bold text-sm flex items-center justify-center shrink-0 tracking-wide shadow-2xs">
                      {member.initials}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display text-base sm:text-lg font-bold text-slate-900 truncate">
                        {member.name}
                      </h4>
                      <p className="text-xs sm:text-sm font-medium text-[#274E91] truncate">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mt-4">{member.bio}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500">
                  <span>{member.department}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{member.experience}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            key={`branches-${language}`}
            className="ojx-fade-in grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {localizedBranches.map((branch) => {
              const mapUrl = getGoogleMapsUrl(branch.coordinatesLabel, branch.address);
              return (
                <div
                  key={branch.id}
                  className="bg-white border border-slate-200 hover:border-[#274E91]/40 hover:-translate-y-0.5 hover:shadow-md rounded-xl p-6 flex flex-col justify-between transition-all duration-200"
                >
                  <div>
                    <p className="text-xs font-medium text-[#274E91]">
                      {branch.region} · {branch.role}
                    </p>
                    <h4 className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
                      {branch.name}
                    </h4>

                    <div className="mt-4 space-y-2.5 text-sm text-slate-600">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#274E91] mt-0.5 shrink-0" />
                        <span>{branch.address}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-[#274E91] shrink-0" />
                        <a
                          href={`tel:${branch.phone.replace(/[^\d+]/g, '')}`}
                          className="font-mono text-xs sm:text-sm tabular-nums text-slate-800 hover:text-[#274E91] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
                        >
                          {branch.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Mail className="w-4 h-4 text-[#274E91] shrink-0" />
                        <a
                          href={`mailto:${branch.email}`}
                          className="hover:text-[#274E91] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91] rounded"
                        >
                          {branch.email}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-end justify-between gap-3 text-xs text-slate-500">
                    <div className="space-y-1">
                      <div className="font-medium text-slate-700">{branch.capacity}</div>
                      <div>{branch.standards}</div>
                    </div>

                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#274E91]/25 bg-[#EEF4FC] hover:bg-[#dfe9f8] text-[#274E91] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#274E91]"
                    >
                      <span>{isEn ? 'View IP Map' : 'Xem bản đồ KCN'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
