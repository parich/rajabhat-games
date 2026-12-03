import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  Flag,
  Flame,
  HeartHandshake,
  MapPin,
  Radio,
  Trophy,
  Users,
} from 'lucide-react';
import type { Locale } from '../types/games';
import { GENERATED_ASSETS, MASCOT_ROLES } from '../data/gamesData';
import { getCopy } from '../data/translations';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  locale: Locale;
  onOpenBlueprint: () => void;
  registeredCount: number;
}

const KPI_ICONS = [Building2, Users, Flag, Trophy, Award, Compass];

export function HeroSection({
  locale,
  onOpenBlueprint,
  registeredCount,
}: HeroSectionProps) {
  const t = getCopy(locale);

  return (
    <section
      id="top"
      className="isan-silk-pattern relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] pb-16 pt-6 dark:border-slate-800/80 dark:bg-[#090D16]"
    >
      {/* Subtle athletic motion arc lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-[560px] w-[720px] opacity-[0.07] dark:opacity-[0.12]"
        viewBox="0 0 720 560"
        fill="none"
      >
        <path d="M40 520C220 340 420 200 700 80" stroke="#065F46" strokeWidth="2.5" />
        <path d="M80 540C260 360 450 230 720 120" stroke="#F59E0B" strokeWidth="2" />
        <path d="M120 560C300 390 480 260 720 165" stroke="#0F766E" strokeWidth="1.5" />
      </svg>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Compact Edition Info & Blueprint Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 pb-4 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-[#065F46] dark:text-[#34D399]">
              {locale === 'th' ? 'ครั้งที่ 47 · พ.ศ. 2570' : '47th Edition · 2027'}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span>{t.hero.editionLine}</span>
          </div>

          <button
            type="button"
            onClick={onOpenBlueprint}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-[#065F46] hover:text-[#065F46] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#F59E0B] dark:hover:text-[#F59E0B]"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.hero.blueprintLink}</span>
          </button>
        </div>

        {/* Main 2-Column Modern Olympic / Fluent Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Brand Lockup, Editorial Title, Architectural Event Highlights & Actions */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Official 47th Games + RMU Host Emblem Lockup */}
              <div className="mb-6 flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#065F46] text-white shadow-sm ring-1 ring-[#065F46]/15">
                  <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true" fill="none">
                    <path
                      d="M20 4L33 10.5V22.5C33 29.8 27 34.8 20 37C13 34.8 7 29.8 7 22.5V10.5L20 4Z"
                      stroke="#F59E0B"
                      strokeWidth="2.2"
                    />
                    <text
                      x="20"
                      y="24"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="13"
                      fontWeight="700"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      47
                    </text>
                  </svg>
                </div>
                <div>
                  <p className="font-mono text-xs font-bold tracking-wider text-[#065F46] uppercase dark:text-[#34D399]">
                    RMU · MAHA SARAKHAM 2027
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {locale === 'th'
                      ? 'เจ้าภาพ มหาวิทยาลัยราชภัฏมหาสารคาม'
                      : 'Host · Rajabhat Maha Sarakham University'}
                  </p>
                </div>
              </div>

              {/* Bold Editorial Display Title */}
              <h1 className="max-w-2xl text-balance text-[clamp(2.15rem,3.8vw,3.45rem)] font-extrabold leading-[1.12] tracking-tight text-slate-900 dark:text-white">
                {t.hero.title}
              </h1>

              {/* Editorial Lead Motto */}
              <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {t.hero.subtitle}
              </p>

              {/* Unified Architectural Event Highlights Strip (Olympic / Fluent Hairline Bar) */}
              <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-2xs dark:border-slate-800 dark:bg-[#111827]/95">
                <div className="grid grid-cols-1 divide-y divide-slate-200/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-slate-800">
                  {/* Competition Dates */}
                  <a
                    href="#timeline"
                    className="group flex flex-col justify-between p-4 transition-colors duration-150 hover:bg-slate-50/90 dark:hover:bg-slate-800/45"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#065F46] dark:text-[#34D399]">
                        <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{locale === 'th' ? 'กำหนดการ' : 'Dates'}</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#065F46] dark:group-hover:text-[#34D399]"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-2.5">
                      <p className="text-sm font-bold text-slate-900 tabular-nums dark:text-white">
                        {locale === 'th' ? '18 – 27 ม.ค. 2570' : '18 – 27 Jan 2027'}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {locale === 'th' ? '10 วันแห่งการชิงชัย' : '10 Competition Days'}
                      </p>
                    </div>
                  </a>

                  {/* Host Campus */}
                  <a
                    href="#venues"
                    className="group flex flex-col justify-between p-4 transition-colors duration-150 hover:bg-slate-50/90 dark:hover:bg-slate-800/45"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] dark:text-[#F59E0B]">
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{locale === 'th' ? 'สนามเจ้าภาพ' : 'Host Campus'}</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B45309] dark:group-hover:text-[#F59E0B]"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-2.5">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {locale === 'th' ? 'มรภ.มหาสารคาม' : 'RMU Maha Sarakham'}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {locale === 'th' ? '15+ สนามมาตรฐาน' : '15+ Certified Venues'}
                      </p>
                    </div>
                  </a>

                  {/* Multi-Venue Live Broadcast */}
                  <a
                    href="#livestream"
                    className="group flex flex-col justify-between p-4 transition-colors duration-150 hover:bg-slate-50/90 dark:hover:bg-slate-800/45"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DC2626] dark:text-[#F87171]">
                        <Radio className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{locale === 'th' ? 'ถ่ายทอดสด' : 'Live Broadcast'}</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#DC2626] dark:group-hover:text-[#F87171]"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-2.5">
                      <p className="text-sm font-bold text-slate-900 tabular-nums dark:text-white">
                        {locale === 'th' ? '4 สนามกำลังแข่ง' : '4 Venues On Air'}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {locale === 'th' ? 'รับชมสดหลายสนาม' : 'Multi-Venue Streams'}
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Primary CTA + Secondary Quick Links */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href="#schedule"
                className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#065F46] px-5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#0F766E] dark:bg-[#0F766E] dark:hover:bg-[#065F46]"
              >
                <span>{t.hero.ctaSchedule}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#livestream"
                className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-[#DC2626] hover:text-[#DC2626] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#DC2626] dark:hover:text-[#F87171]"
              >
                <Radio className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                <span>{t.hero.ctaStream}</span>
              </a>

              <a
                href="#medals"
                className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-[#F59E0B] hover:text-[#B45309] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#F59E0B] dark:hover:text-[#F59E0B]"
              >
                <Trophy className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                <span>{t.hero.ctaMedals}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Official Mascots Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-[#111827]">
              <div
                className="h-1.5 w-full bg-gradient-to-r from-[#065F46] via-[#0F766E] to-[#F59E0B]"
                aria-hidden="true"
              />
              <div className="flex flex-1 items-center justify-center bg-white p-5">
                <SafeImage
                  src={GENERATED_ASSETS.mascot}
                  alt={
                    locale === 'th'
                      ? 'มาสคอตทางการ อ้ายจาน และ น้องทองกวาว ประจำการแข่งขันกีฬานักศึกษามหาวิทยาลัยราชภัฏภาคอีสาน ครั้งที่ 47'
                      : 'Official Mascots Ai Jan and Nong Thongkwao for the 47th Northeastern Rajabhat Games 2027'
                  }
                  eager
                  className="max-h-[340px] w-full object-contain lg:max-h-[360px]"
                  fallbackTitle={t.hero.mascotCaption}
                  fallbackSubtitle="RMU 2027"
                />
              </div>
              <div className="border-t border-slate-200/80 bg-white px-5 py-4 dark:border-slate-800 dark:bg-[#111827]">
                <p className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                  {t.hero.mascotCaption}
                </p>

                {/* Distinct Dual Mascot Role Split */}
                <div className="mt-3 grid grid-cols-1 gap-3 border-t border-slate-200/70 pt-3 sm:grid-cols-2 sm:divide-x sm:divide-slate-200/70 dark:border-slate-800 dark:sm:divide-slate-800">
                  <div className="sm:pr-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#065F46] dark:text-[#34D399]">
                      <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{MASCOT_ROLES.aiJan.name[locale]}</span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {MASCOT_ROLES.aiJan.traits[locale]}
                    </p>
                  </div>

                  <div className="sm:pl-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#B45309] dark:text-[#F59E0B]">
                      <HeartHandshake className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{MASCOT_ROLES.nongThongkwao.name[locale]}</span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {MASCOT_ROLES.nongThongkwao.traits[locale]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: EXECUTIVE STATISTICS DASHBOARD (Full-Width Strip Below Hero Split) */}
        <div
          aria-label={t.stats.heading}
          className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
        >
          {t.stats.items.map((item, idx) => {
            const Icon = KPI_ICONS[idx % KPI_ICONS.length];
            const displayValue =
              idx === 1 && registeredCount > 0
                ? `${(4500 + registeredCount).toLocaleString()}+`
                : item.value;
            return (
              <div
                key={item.label}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-[#065F46]/40 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#F59E0B]/40"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-5 w-5 text-[#065F46] dark:text-[#34D399]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] font-medium text-slate-400 tabular-nums dark:text-slate-500">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-4">
                  <div className="font-mono text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl dark:text-white">
                    {displayValue}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
