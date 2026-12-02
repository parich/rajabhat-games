import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  Calendar,
  CircleDot,
  Crosshair,
  ExternalLink,
  Flame,
  Gamepad2,
  MapPin,
  Shield,
  Sun,
  Swords,
  Trophy,
  Users,
  Waves,
  Zap,
} from 'lucide-react';
import type { Locale, SportCategory, Venue } from '../types/games';
import { getCopy } from '../data/translations';
import { SafeImage } from './SafeImage';

interface SportsAndVenuesSectionProps {
  locale: Locale;
  sports: SportCategory[];
  venues: Venue[];
  onSelectSportSchedule: (sportId: string) => void;
  onSelectVenueSchedule: (venueId: string) => void;
}

const SPORT_ICONS: Record<string, typeof Trophy> = {
  football: Trophy,
  futsal: Flame,
  basketball: CircleDot,
  volleyball: Activity,
  'beach-volleyball': Sun,
  badminton: Zap,
  'table-tennis': Crosshair,
  tennis: CircleDot,
  'sepak-takraw': Award,
  athletics: Activity,
  swimming: Waves,
  taekwondo: Shield,
  'muay-thai': Swords,
  karate: Shield,
  judo: Shield,
  petanque: CircleDot,
  esports: Gamepad2,
};

type SportGroupFilter = 'ALL' | SportCategory['categoryGroup'];

export function SportsAndVenuesSection({
  locale,
  sports,
  venues,
  onSelectSportSchedule,
  onSelectVenueSchedule,
}: SportsAndVenuesSectionProps) {
  const t = getCopy(locale);
  const [groupFilter, setGroupFilter] = useState<SportGroupFilter>('ALL');
  const sportMap = new Map(sports.map((s) => [s.id, s]));

  const groupTabs: { id: SportGroupFilter; label: string }[] = [
    { id: 'ALL', label: locale === 'th' ? 'ทั้งหมด' : 'All' },
    { id: 'team', label: locale === 'th' ? 'กีฬาทีม' : 'Team' },
    { id: 'racket', label: locale === 'th' ? 'แร็กเก็ต' : 'Racket' },
    { id: 'individual', label: locale === 'th' ? 'บุคคล' : 'Individual' },
    { id: 'combat', label: locale === 'th' ? 'ศิลปะการต่อสู้' : 'Combat' },
    { id: 'digital', label: locale === 'th' ? 'อีสปอร์ต' : 'Esports' },
  ];

  const visibleSports =
    groupFilter === 'ALL'
      ? sports
      : sports.filter((sport) => sport.categoryGroup === groupFilter);

  return (
    <>
      {/* SECTION 7: SPORTS CATEGORIES */}
      <section
        id="sports"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0D1320]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {t.sports.heading}
              </h2>
              <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
                {t.sports.subheading}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={locale === 'th' ? 'กรองกลุ่มชนิดกีฬา' : 'Filter sports by category'}
              className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl bg-slate-100 p-1 lg:self-auto dark:bg-slate-800"
            >
              {groupTabs.map((tab) => {
                const active = groupFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGroupFilter(tab.id)}
                    className={`h-9 whitespace-nowrap rounded-lg px-3 text-xs font-semibold transition-colors duration-150 ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {visibleSports.map((sport) => {
              const Icon = SPORT_ICONS[sport.id] ?? Trophy;
              const isCover = sport.imageFit === 'cover';

              return (
                <button
                  key={sport.id}
                  type="button"
                  onClick={() => onSelectSportSchedule(sport.id)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] text-left transition-all duration-150 hover:border-[#065F46] hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#F59E0B] dark:hover:bg-[#151F32]"
                >
                  {/* Visual Mascot / Sport Artwork Frame */}
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200/70 dark:border-slate-800 ${
                      sport.image && !isCover
                        ? 'bg-white p-3'
                        : 'bg-slate-100 dark:bg-slate-900'
                    }`}
                  >
                    {sport.image ? (
                      <SafeImage
                        src={sport.image}
                        alt={
                          locale === 'th'
                            ? `ภาพมาสคอตชนิดกีฬา ${sport.name.th} — อ้ายจานและน้องทองกวาว`
                            : `${sport.name.en} mascot illustration — Ai Jan and Nong Thongkwao`
                        }
                        className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.04] ${
                          isCover ? 'object-cover' : 'object-contain'
                        }`}
                        fallbackTitle={sport.name[locale]}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#065F46] via-[#0F766E] to-[#0F172A] p-5 text-white">
                        <Icon className="h-10 w-10 text-[#F59E0B]" aria-hidden="true" />
                        <span className="mt-2 font-mono text-[11px] font-semibold tracking-wider text-emerald-100 uppercase">
                          {sport.name.en}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#065F46] dark:text-[#34D399]">
                          <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{locale === 'th' ? sport.name.en : sport.name.th}</span>
                        </span>
                        <span className="font-mono font-semibold tabular-nums">
                          {sport.activeEvents} {t.sports.eventsUnit}
                        </span>
                      </div>

                      <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                        {sport.name[locale]}
                      </h3>

                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {sport.featuredSummary[locale]}
                      </p>
                    </div>

                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#065F46] dark:text-[#34D399]">
                      <span>{t.sports.viewSchedule}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: COMPETITION VENUES */}
      <section
        id="venues"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#F8FAFC] py-16 dark:border-slate-800/80 dark:bg-[#090D16]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.venues.heading}
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
              {t.venues.subheading}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {venues.map((venue) => {
              const hostedNames = venue.hostedSportIds
                .map((id) => sportMap.get(id)?.name[locale])
                .filter(Boolean)
                .join(' · ');

              return (
                <article
                  key={venue.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                    {venue.image ? (
                      <SafeImage
                        src={venue.image}
                        alt={venue.name[locale]}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                        fallbackTitle={venue.name[locale]}
                        fallbackSubtitle={venue.zone[locale]}
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label={venue.name[locale]}
                        className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#065F46] via-[#0B5D4B] to-[#0F172A] p-5"
                      >
                        <svg
                          viewBox="0 0 320 220"
                          className="h-full w-full"
                          fill="none"
                          aria-hidden="true"
                        >
                          {/* Subtle architectural blueprint grid */}
                          <rect
                            x="12"
                            y="12"
                            width="296"
                            height="196"
                            rx="12"
                            stroke="rgba(255,255,255,0.16)"
                            strokeWidth="1.5"
                          />
                          {/* Beach Volleyball Sand Court */}
                          <rect
                            x="28"
                            y="34"
                            width="124"
                            height="84"
                            rx="6"
                            fill="rgba(245,158,11,0.18)"
                            stroke="#F59E0B"
                            strokeWidth="1.5"
                          />
                          <line
                            x1="90"
                            y1="34"
                            x2="90"
                            y2="118"
                            stroke="#FDE68A"
                            strokeWidth="2"
                            strokeDasharray="4 3"
                          />
                          <text
                            x="90"
                            y="134"
                            textAnchor="middle"
                            fill="#FDE68A"
                            fontSize="9"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            BEACH VOLLEYBALL ARENA
                          </text>
                          {/* Petanque Gravel Lanes */}
                          {[0, 1, 2, 3].map((lane) => (
                            <rect
                              key={lane}
                              x={172 + lane * 30}
                              y="34"
                              width="24"
                              height="120"
                              rx="4"
                              fill="rgba(255,255,255,0.08)"
                              stroke="rgba(255,255,255,0.35)"
                              strokeWidth="1.2"
                            />
                          ))}
                          <circle cx="184" cy="64" r="3" fill="#F59E0B" />
                          <circle cx="214" cy="112" r="3" fill="#F59E0B" />
                          <circle cx="244" cy="82" r="3" fill="#F59E0B" />
                          <circle cx="274" cy="128" r="3" fill="#F59E0B" />
                          <text
                            x="230"
                            y="172"
                            textAnchor="middle"
                            fill="rgba(255,255,255,0.85)"
                            fontSize="9"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            12 PETANQUE LANES · RMU WEST
                          </text>
                          {/* Site label */}
                          <text
                            x="28"
                            y="188"
                            fill="rgba(255,255,255,0.65)"
                            fontSize="8.5"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            RMU OUTDOOR PARK · 900 SEATS
                          </text>
                        </svg>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="truncate font-medium text-[#065F46] dark:text-[#34D399]">
                          {venue.zone[locale]}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono tabular-nums">
                          <Users className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {venue.capacity.toLocaleString()} {t.venues.capacityUnit}
                          </span>
                        </span>
                      </div>

                      <h3 className="mt-2 text-base font-bold leading-snug text-slate-900 dark:text-white">
                        {venue.name[locale]}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {hostedNames}
                      </p>

                      <p className="mt-2 inline-flex items-start gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{venue.address[locale]}</span>
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => onSelectVenueSchedule(venue.id)}
                        className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#065F46] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E] dark:bg-[#0F766E] dark:hover:bg-[#065F46]"
                      >
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.venues.venueSchedule}</span>
                      </button>

                      <a
                        href={venue.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <span>{t.venues.directions}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
