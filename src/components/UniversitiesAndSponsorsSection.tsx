import { useEffect, useRef, useState, type CSSProperties, type TouchEvent } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import type { Locale, SponsorPartner, University } from '../types/games';
import { getNextCarouselIndex, getVisibleCarouselItems } from '../utils/gamesLogic';

interface UniversitiesAndSponsorsSectionProps {
  locale: Locale;
  universities: University[];
  sponsors: SponsorPartner[];
}

function SponsorBrandLogo({ sponsor }: { sponsor: SponsorPartner }) {
  switch (sponsor.id) {
    case 'ais':
      return (
        <svg viewBox="0 0 160 56" className="h-11 w-auto" role="img" aria-label="AIS 5G logo">
          <path
            d="M16 40L28 14L40 40H33.5L31 34H25L22.5 40H16ZM26.8 29H29.2L28 24.8L26.8 29Z"
            fill="#65A30D"
          />
          <rect x="45" y="15" width="6.5" height="25" rx="2" fill="#65A30D" />
          <path
            d="M68 20.5C65.5 18.8 61.5 18.8 61.5 21.8C61.5 24.4 73 24.2 73 32.5C73 38.2 67.5 41 61.2 41C57 41 53.5 39.6 51.5 37.8L54.8 33.2C56.8 34.8 59.1 35.6 61.4 35.6C64.2 35.6 66 34.6 66 32.8C66 29.8 54.5 30.2 54.5 22.1C54.5 16.7 59.5 14 65 14C68.6 14 71.5 15 73.5 16.6L68 20.5Z"
            fill="#65A30D"
          />
          <rect x="82" y="13" width="58" height="28" rx="8" fill="#065F46" />
          <text
            x="111"
            y="32"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            5G
          </text>
          <path d="M132 10C138 10 144 14 146 20" stroke="#84CC16" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'ktb':
      return (
        <svg viewBox="0 0 180 56" className="h-11 w-auto" role="img" aria-label="Krung Thai Bank logo">
          <rect x="10" y="10" width="36" height="36" rx="10" fill="#0284C7" />
          <path
            d="M21 35C22 27 28 21 37 19C34 25 32 30 30 35H21Z"
            fill="#FFFFFF"
          />
          <path d="M18 36H38" stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" />
          <text
            x="56"
            y="29"
            fill="#0369A1"
            fontSize="16"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Krungthai
          </text>
          <text
            x="56"
            y="43"
            fill="#64748B"
            fontSize="10"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            KTB · BANKING
          </text>
        </svg>
      );

    case 'tpbs':
      return (
        <svg viewBox="0 0 170 56" className="h-11 w-auto" role="img" aria-label="Thai PBS logo">
          <circle cx="28" cy="28" r="18" fill="#EA580C" />
          <path
            d="M21 22C25 18 32 18 35 23C38 28 35 35 28 36C24 37 20 34 20 30"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="28" cy="28" r="4" fill="#FFFFFF" />
          <text
            x="55"
            y="33"
            fill="#1E3A8A"
            fontSize="20"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Thai
          </text>
          <text
            x="101"
            y="33"
            fill="#EA580C"
            fontSize="20"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            PBS
          </text>
        </svg>
      );

    case 'nt':
      return (
        <svg viewBox="0 0 212 56" className="h-11 w-auto" role="img" aria-label="National Telecom NT logo">
          <rect x="10" y="10" width="44" height="36" rx="10" fill="#FFD100" />
          <text
            x="32"
            y="34"
            textAnchor="middle"
            fill="#1E293B"
            fontSize="20"
            fontWeight="900"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            NT
          </text>
          <text
            x="64"
            y="27"
            fill="#0F172A"
            fontSize="13.5"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            National Telecom
          </text>
          <text
            x="64"
            y="41"
            fill="#64748B"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            PUBLIC COMPANY LIMITED
          </text>
        </svg>
      );

    case 'ptt':
      return (
        <svg viewBox="0 0 170 56" className="h-11 w-auto" role="img" aria-label="PTT Group logo">
          <path
            d="M28 10C34 17 40 23 40 31C40 38.2 34.6 44 28 44C21.4 44 16 38.2 16 31C16 23 22 17 28 10Z"
            fill="#0066B3"
          />
          <path
            d="M28 18C32 23 35 27 35 32C35 36.2 31.8 39.5 28 39.5C24.2 39.5 21 36.2 21 32C21 27 24 23 28 18Z"
            fill="#E31837"
          />
          <circle cx="28" cy="33" r="3.5" fill="#FFFFFF" />
          <text
            x="52"
            y="33"
            fill="#0066B3"
            fontSize="22"
            fontWeight="900"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            PTT
          </text>
          <text
            x="99"
            y="33"
            fill="#334155"
            fontSize="14"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Group
          </text>
        </svg>
      );

    case 'cpall':
    default:
      return (
        <svg viewBox="0 0 186 56" className="h-11 w-auto" role="img" aria-label="CP ALL logo">
          <rect x="10" y="12" width="38" height="32" rx="9" fill="#059669" />
          <path d="M10 35H48V39C48 41.8 45.8 44 43 44H15C12.2 44 10 41.8 10 39V35Z" fill="#DC2626" />
          <text
            x="29"
            y="30"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            CP
          </text>
          <text
            x="58"
            y="32"
            fill="#0F172A"
            fontSize="19"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            CP ALL
          </text>
          <text
            x="58"
            y="44"
            fill="#64748B"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            CORPORATE PARTNER
          </text>
        </svg>
      );
  }
}

export function UniversitiesAndSponsorsSection({
  locale,
  universities,
  sponsors,
}: UniversitiesAndSponsorsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const touchStartX = useRef<number | null>(null);

  // Sync visible card count responsively (1 mobile, 2 tablet, 3 desktop)
  useEffect(() => {
    const updateCount = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setVisibleCount(1);
      } else if (w < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  // Auto-slide every 4 seconds with pause on hover/focus
  useEffect(() => {
    if (isPaused || sponsors.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => getNextCarouselIndex(prev, 1, sponsors.length));
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isPaused, sponsors.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => getNextCarouselIndex(prev, -1, sponsors.length));
  };

  const handleNext = () => {
    setActiveIndex((prev) => getNextCarouselIndex(prev, 1, sponsors.length));
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current !== null) {
      const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
      const diff = touchStartX.current - endX;
      if (Math.abs(diff) >= 40) {
        if (diff > 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const visibleSponsors = getVisibleCarouselItems(sponsors, activeIndex, visibleCount);

  return (
    <>
      {/* SECTION 1: PARTICIPATING UNIVERSITIES (Color Identity Cards — No Logos) */}
      <section
        id="universities"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#F8FAFC] py-16 dark:border-slate-800/80 dark:bg-[#090D16]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#065F46] uppercase dark:text-[#34D399]">
                {locale === 'th'
                  ? 'เครือข่าย 11 สถาบันราชภัฏภาคตะวันออกเฉียงเหนือ'
                  : '11 Northeastern Rajabhat University Delegations'}
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {locale === 'th'
                  ? 'มหาวิทยาลัยราชภัฏที่เข้าร่วมการแข่งขัน'
                  : 'Participating Universities'}
              </h2>
              <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
                {locale === 'th'
                  ? 'อัตลักษณ์สีประจำสถาบันทั้ง 11 แห่ง คลิกที่การ์ดเพื่อเข้าชมเว็บไซต์ทางการของแต่ละมหาวิทยาลัย'
                  : 'Represented by each institution’s official color identity. Select any card to visit the university’s official website.'}
              </p>
            </div>
            <p className="font-mono text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
              {universities.length} {locale === 'th' ? 'มหาวิทยาลัย' : 'Universities'}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {universities.map((uni) => {
              const cardStyle = {
                '--uni-primary': uni.primaryColor,
                '--uni-secondary': uni.accentColor,
              } as CSSProperties;

              return (
                <a
                  key={uni.code}
                  href={uni.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={cardStyle}
                  aria-label={`${uni.code} — ${uni.name[locale]} (${locale === 'th' ? 'เปิดเว็บไซต์ในแท็บใหม่' : 'opens website in a new tab'})`}
                  className="uni-identity-card group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-slate-200/90 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 dark:border-slate-800 dark:bg-[#111827]"
                >
                  {/* Official Dual-Tone Identity Color Banner */}
                  <div className="flex h-3 w-full" aria-hidden="true">
                    <span
                      className="h-full w-[72%]"
                      style={{ backgroundColor: uni.primaryColor }}
                    />
                    <span
                      className="h-full w-[28%]"
                      style={{ backgroundColor: uni.accentColor }}
                    />
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                          {uni.code}
                        </span>
                        {uni.isHost ? (
                          <span className="text-[11px] font-bold tracking-wide text-red-600 uppercase dark:text-rose-400">
                            {locale === 'th' ? 'เจ้าภาพ 2570' : 'Host 2027'}
                          </span>
                        ) : (
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: uni.primaryColor }}
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {uni.shortName.en}
                      </p>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {uni.name[locale]}
                      </p>

                      <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{uni.province[locale]}</span>
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-semibold text-slate-700 transition-colors group-hover:text-slate-950 dark:border-slate-800 dark:text-slate-300 dark:group-hover:text-white">
                      <span>{locale === 'th' ? 'เข้าชมเว็บไซต์' : 'Visit Website'}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: SPONSORS & PARTNERS (Auto-Sliding Infinite Logo Carousel) */}
      <section
        id="partners"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0D1320]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#B45309] uppercase dark:text-[#F59E0B]">
                {locale === 'th' ? 'ผู้สนับสนุนและพันธมิตรอย่างเป็นทางการ' : 'Official Event Ecosystem'}
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {locale === 'th' ? 'ผู้สนับสนุนและพันธมิตร' : 'Sponsors & Partners'}
              </h2>
              <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
                {locale === 'th'
                  ? 'องค์กรชั้นนำด้านเทคโนโลยี การเงิน สื่อมวลชน พลังงาน และโครงสร้างพื้นฐานที่ร่วมขับเคลื่อนการแข่งขันครั้งที่ 47'
                  : 'Leading technology, banking, broadcast, infrastructure, energy, and corporate partners powering the 47th Games.'}
              </p>
            </div>

            {/* Manual Carousel Navigation Controls */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={locale === 'th' ? 'ผู้สนับสนุนก่อนหน้า' : 'Previous sponsor'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#065F46] hover:text-[#065F46] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#F59E0B] dark:hover:text-[#F59E0B]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={locale === 'th' ? 'ผู้สนับสนุนถัดไป' : 'Next sponsor'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#065F46] hover:text-[#065F46] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#F59E0B] dark:hover:text-[#F59E0B]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Interactive Infinite Carousel Viewport */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label={locale === 'th' ? 'สไลด์ผู้สนับสนุนและพันธมิตร' : 'Sponsors and partners carousel'}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="mt-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleSponsors.map((sponsor) => (
                <a
                  key={`${sponsor.id}-${activeIndex}`}
                  href={sponsor.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${sponsor.name[locale]} — ${sponsor.category[locale]}`}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#065F46]/60 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#F59E0B]/60 dark:hover:bg-[#151F32]"
                >
                  <div>
                    {/* Clean Pure-White Logo Showcase Pad */}
                    <div className="flex h-24 items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-5 shadow-2xs transition-transform duration-200 group-hover:scale-[1.01] dark:border-slate-700/60">
                      <SponsorBrandLogo sponsor={sponsor} />
                    </div>

                    {/* Sponsor Details */}
                    <div className="mt-5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#065F46] dark:text-[#F59E0B]">
                          {sponsor.category[locale]}
                        </span>
                        <span className="font-mono font-bold text-slate-400 dark:text-slate-500">
                          {sponsor.shortName}
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                        {sponsor.name[locale]}
                      </h3>

                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {sponsor.description[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 text-xs font-semibold text-slate-700 transition-colors group-hover:text-[#065F46] dark:border-slate-800 dark:text-slate-300 dark:group-hover:text-[#F59E0B]">
                    <span>{locale === 'th' ? 'เข้าชมเว็บไซต์' : 'Visit Website'}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>

            {/* Pagination Dots & Auto-Slide Status */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label={locale === 'th' ? 'เลือกสไลด์ผู้สนับสนุน' : 'Select sponsor slide'}
              >
                {sponsors.map((sponsor, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={sponsor.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`${sponsor.name[locale]} (${idx + 1}/${sponsors.length})`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2.5 rounded-full transition-all duration-200 ${
                        isActive
                          ? 'w-8 bg-[#065F46] dark:bg-[#F59E0B]'
                          : 'w-2.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700 dark:hover:bg-slate-500'
                      }`}
                    />
                  );
                })}
              </div>

              <p className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {String(activeIndex + 1).padStart(2, '0')} / {String(sponsors.length).padStart(2, '0')}
                {' · '}
                {isPaused
                  ? locale === 'th'
                    ? 'หยุดชั่วคราว'
                    : 'Paused'
                  : locale === 'th'
                    ? 'เลื่อนอัตโนมัติ 4 วินาที'
                    : 'Auto-slide 4s'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
