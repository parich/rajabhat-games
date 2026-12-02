import { Clock, MapPin, RefreshCw, RotateCcw } from 'lucide-react';
import type { Locale, MatchItem, MatchStatus, SportCategory, University, Venue } from '../types/games';
import { getCopy } from '../data/translations';
import { filterMatches, getMatchWinnerSide } from '../utils/gamesLogic';
import { UniversityCrest } from './UniversityCrest';

interface MatchAndLiveSectionProps {
  locale: Locale;
  matches: MatchItem[];
  universities: University[];
  sports: SportCategory[];
  venues: Venue[];
  selectedSportId: string;
  selectedUniversityCode: string;
  selectedStatus: 'ALL' | MatchStatus;
  selectedVenueId: string;
  onChangeSport: (sportId: string) => void;
  onChangeUniversity: (code: string) => void;
  onChangeStatus: (status: 'ALL' | MatchStatus) => void;
  onClearVenue: () => void;
  onResetFilters: () => void;
  onSimulateLiveRefresh: () => void;
  lastSyncedLabel: string;
}

export function MatchAndLiveSection({
  locale,
  matches,
  universities,
  sports,
  venues,
  selectedSportId,
  selectedUniversityCode,
  selectedStatus,
  selectedVenueId,
  onChangeSport,
  onChangeUniversity,
  onChangeStatus,
  onClearVenue,
  onResetFilters,
  onSimulateLiveRefresh,
  lastSyncedLabel,
}: MatchAndLiveSectionProps) {
  const t = getCopy(locale);

  const uniMap = new Map(universities.map((u) => [u.code, u]));
  const sportMap = new Map(sports.map((s) => [s.id, s]));
  const venueMap = new Map(venues.map((v) => [v.id, v]));

  const filteredMatches = filterMatches(matches, {
    sportId: selectedSportId,
    universityCode: selectedUniversityCode,
    status: selectedStatus,
    venueId: selectedVenueId,
  });

  const liveMatches = matches.filter((m) => m.status === 'LIVE');
  const activeVenue = selectedVenueId !== 'ALL' ? venueMap.get(selectedVenueId) : undefined;
  const hasActiveFilters =
    selectedSportId !== 'ALL' ||
    selectedUniversityCode !== 'ALL' ||
    selectedStatus !== 'ALL' ||
    selectedVenueId !== 'ALL';

  const statusTabs: { value: 'ALL' | MatchStatus; label: string }[] = [
    { value: 'ALL', label: t.matches.statusAll },
    { value: 'LIVE', label: t.matches.statusLive },
    { value: 'UPCOMING', label: t.matches.statusUpcoming },
    { value: 'FINISHED', label: t.matches.statusFinished },
  ];

  return (
    <>
      {/* SECTION 4: TODAY'S MATCHES (MATCH CENTER) */}
      <section
        id="schedule"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#F8FAFC] py-16 dark:border-slate-800/80 dark:bg-[#090D16]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {t.matches.heading}
              </h2>
              <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
                {t.matches.subheading}
              </p>
            </div>
            <div className="text-sm font-medium text-slate-500 tabular-nums dark:text-slate-400">
              {filteredMatches.length} {t.matches.matchCount}
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800 dark:bg-[#111827]">
            {/* Status Segmented Tabs */}
            <div
              role="tablist"
              aria-label={locale === 'th' ? 'กรองตามสถานะการแข่งขัน' : 'Filter by match status'}
              className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80"
            >
              {statusTabs.map((tab) => {
                const active = selectedStatus === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onChangeStatus(tab.value)}
                    className={`h-9 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold transition-colors duration-150 ${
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

            {/* Dropdown Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <label className="sr-only" htmlFor="schedule-sport-filter">
                {t.matches.allSports}
              </label>
              <select
                id="schedule-sport-filter"
                value={selectedSportId}
                onChange={(e) => onChangeSport(e.target.value)}
                className="h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value="ALL">{t.matches.allSports}</option>
                {sports.map((sport) => (
                  <option key={sport.id} value={sport.id}>
                    {sport.name[locale]}
                  </option>
                ))}
              </select>

              <label className="sr-only" htmlFor="schedule-uni-filter">
                {t.matches.allUniversities}
              </label>
              <select
                id="schedule-uni-filter"
                value={selectedUniversityCode}
                onChange={(e) => onChangeUniversity(e.target.value)}
                className="h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value="ALL">{t.matches.allUniversities}</option>
                {universities.map((uni) => (
                  <option key={uni.code} value={uni.code}>
                    {uni.code} — {uni.shortName[locale]}
                  </option>
                ))}
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.matches.resetFilters}</span>
                </button>
              )}
            </div>
          </div>

          {/* Active Venue Notice */}
          {activeVenue && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#065F46]/25 bg-[#065F46]/5 px-4 py-2.5 text-sm text-slate-800 dark:border-[#34D399]/30 dark:bg-[#065F46]/15 dark:text-slate-100">
              <span>
                <strong className="font-semibold">{t.matches.venueFilterLabel}</strong>{' '}
                {activeVenue.name[locale]}
              </span>
              <button
                type="button"
                onClick={onClearVenue}
                className="text-xs font-semibold text-[#065F46] underline underline-offset-4 hover:text-[#0F766E] dark:text-[#F59E0B]"
              >
                {t.matches.resetFilters}
              </button>
            </div>
          )}

          {/* Match Grid or Empty State */}
          {filteredMatches.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center dark:border-slate-800 dark:bg-[#111827]">
              <p className="text-base font-semibold text-slate-900 dark:text-white">
                {t.matches.emptyTitle}
              </p>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                {t.matches.emptyDesc}
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-[#065F46] px-4 text-sm font-semibold text-white hover:bg-[#0F766E]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{t.matches.resetFilters}</span>
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredMatches.map((match) => {
                const home = uniMap.get(match.homeCode);
                const away = uniMap.get(match.awayCode);
                const sport = sportMap.get(match.sportId);
                const venue = venueMap.get(match.venueId);
                const winner = getMatchWinnerSide(match);

                if (!home || !away) return null;

                return (
                  <article
                    key={match.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-slate-700"
                  >
                    {/* Header Metadata Line (Clean Unboxed Typography) */}
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <div className="truncate font-medium">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {sport?.name[locale]}
                        </span>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span className="font-mono tabular-nums">{match.time}</span>
                      </div>

                      {match.status === 'LIVE' ? (
                        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-bold text-[#DC2626] dark:text-[#F87171]">
                          <span
                            className="h-2 w-2 rounded-full bg-[#DC2626] animate-pulse"
                            aria-hidden="true"
                          />
                          <span>{t.matches.liveBadge}</span>
                        </span>
                      ) : match.status === 'UPCOMING' ? (
                        <span className="shrink-0 text-xs font-semibold text-[#0F766E] dark:text-[#34D399]">
                          {t.matches.upcomingBadge}
                        </span>
                      ) : (
                        <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">
                          {t.matches.finishedBadge}
                        </span>
                      )}
                    </div>

                    <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
                      {match.stage[locale]}
                    </p>

                    {/* Teams & Scoreboard */}
                    <div className="mt-4 divide-y divide-slate-100 border-y border-slate-100 py-2 dark:divide-slate-800/80 dark:border-slate-800/80">
                      {/* Home Row */}
                      <div className="flex items-center justify-between gap-3 py-2">
                        <div className="flex min-w-0 items-center gap-3">
                          <UniversityCrest university={home} size="sm" />
                          <div className="min-w-0">
                            <p
                              className={`truncate text-sm ${
                                winner === 'home'
                                  ? 'font-bold text-slate-900 dark:text-white'
                                  : 'font-medium text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {home.shortName[locale]}
                            </p>
                            <p className="text-[11px] text-slate-400">{home.code}</p>
                          </div>
                        </div>
                        <span
                          className={`font-mono text-xl tabular-nums ${
                            winner === 'home'
                              ? 'font-bold text-[#065F46] dark:text-[#34D399]'
                              : 'font-semibold text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {match.status === 'UPCOMING' ? '—' : match.homeScore}
                        </span>
                      </div>

                      {/* Away Row */}
                      <div className="flex items-center justify-between gap-3 py-2">
                        <div className="flex min-w-0 items-center gap-3">
                          <UniversityCrest university={away} size="sm" />
                          <div className="min-w-0">
                            <p
                              className={`truncate text-sm ${
                                winner === 'away'
                                  ? 'font-bold text-slate-900 dark:text-white'
                                  : 'font-medium text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {away.shortName[locale]}
                            </p>
                            <p className="text-[11px] text-slate-400">{away.code}</p>
                          </div>
                        </div>
                        <span
                          className={`font-mono text-xl tabular-nums ${
                            winner === 'away'
                              ? 'font-bold text-[#065F46] dark:text-[#34D399]'
                              : 'font-semibold text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {match.status === 'UPCOMING' ? '—' : match.awayScore}
                        </span>
                      </div>
                    </div>

                    {/* Footer: Venue & Progress */}
                    <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{venue?.name[locale]}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[11px] font-medium tabular-nums text-slate-600 dark:text-slate-300">
                        {match.progressLabel[locale]}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: LIVE RESULTS (REAL-TIME SCOREBOARD) */}
      <section
        id="live"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0D1320]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {t.live.heading}
              </h2>
              <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
                {t.live.subheading}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {t.live.lastUpdated}: {lastSyncedLabel}
                </span>
              </span>
              <button
                type="button"
                onClick={onSimulateLiveRefresh}
                className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-xs font-semibold text-slate-800 transition-colors duration-150 hover:border-[#065F46] hover:text-[#065F46] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#F59E0B] dark:hover:text-[#F59E0B]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.live.refreshBtn}</span>
              </button>
            </div>
          </div>

          {/* Broadcast-Style Live Scoreboards */}
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {liveMatches.map((match) => {
              const home = uniMap.get(match.homeCode);
              const away = uniMap.get(match.awayCode);
              const sport = sportMap.get(match.sportId);
              const venue = venueMap.get(match.venueId);
              const winner = getMatchWinnerSide(match);

              if (!home || !away) return null;

              return (
                <article
                  key={match.id}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#111827]"
                >
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3.5 dark:border-slate-800">
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {sport?.name[locale]}
                      </span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span>{match.stage[locale]}</span>
                    </div>

                    <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#DC2626] tabular-nums dark:text-[#F87171]">
                      <span
                        className="h-2 w-2 rounded-full bg-[#DC2626] animate-pulse"
                        aria-hidden="true"
                      />
                      <span>{t.matches.liveBadge}</span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                        /
                      </span>
                      <span className="text-slate-800 dark:text-slate-200">
                        {match.progressLabel[locale]}
                      </span>
                    </div>
                  </div>

                  {/* Main Versus Score Block */}
                  <div className="mt-5 grid grid-cols-3 items-center gap-3">
                    {/* Home */}
                    <div className="flex flex-col items-start gap-2">
                      <UniversityCrest university={home} size="lg" />
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {home.shortName[locale]}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {home.code}
                          {winner === 'home' && (
                            <span className="ml-1.5 font-semibold text-[#065F46] dark:text-[#34D399]">
                              · {t.live.leading}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Score Center */}
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="flex items-baseline gap-2.5 font-mono text-4xl font-bold tracking-tight tabular-nums sm:text-5xl">
                        <span
                          className={
                            winner === 'home'
                              ? 'text-[#065F46] dark:text-[#34D399]'
                              : 'text-slate-900 dark:text-white'
                          }
                        >
                          {match.homeScore}
                        </span>
                        <span className="text-2xl text-slate-300 dark:text-slate-700">:</span>
                        <span
                          className={
                            winner === 'away'
                              ? 'text-[#065F46] dark:text-[#34D399]'
                              : 'text-slate-900 dark:text-white'
                          }
                        >
                          {match.awayScore}
                        </span>
                      </div>
                      <span className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {winner === 'tie' ? t.live.tied : venue?.zone[locale]}
                      </span>
                    </div>

                    {/* Away */}
                    <div className="flex flex-col items-end gap-2 text-right">
                      <UniversityCrest university={away} size="lg" />
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {away.shortName[locale]}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {winner === 'away' && (
                            <span className="mr-1.5 font-semibold text-[#065F46] dark:text-[#34D399]">
                              {t.live.leading} ·
                            </span>
                          )}
                          {away.code}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Period / Set Breakdown Table */}
                  {match.periods && match.periods.length > 0 && (
                    <div className="mt-5 overflow-x-auto border-t border-slate-200/80 pt-3.5 dark:border-slate-800">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="text-slate-500 dark:text-slate-400">
                            <th className="py-1 font-medium">
                              {locale === 'th' ? 'สถาบัน' : 'Team'}
                            </th>
                            {match.periods.map((p, idx) => (
                              <th
                                key={idx}
                                className="py-1 text-right font-mono font-medium tabular-nums"
                              >
                                {p.label[locale]}
                              </th>
                            ))}
                            <th className="py-1 text-right font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                              {locale === 'th' ? 'รวม' : 'Total'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/60 font-mono tabular-nums dark:divide-slate-800/80">
                          <tr>
                            <td className="py-1.5 font-sans font-semibold text-slate-800 dark:text-slate-200">
                              {home.code}
                            </td>
                            {match.periods.map((p, idx) => (
                              <td
                                key={idx}
                                className="py-1.5 text-right text-slate-600 dark:text-slate-300"
                              >
                                {p.home}
                              </td>
                            ))}
                            <td className="py-1.5 text-right font-bold text-[#065F46] dark:text-[#34D399]">
                              {match.homeScore}
                            </td>
                          </tr>
                          <tr>
                            <td className="py-1.5 font-sans font-semibold text-slate-800 dark:text-slate-200">
                              {away.code}
                            </td>
                            {match.periods.map((p, idx) => (
                              <td
                                key={idx}
                                className="py-1.5 text-right text-slate-600 dark:text-slate-300"
                              >
                                {p.away}
                              </td>
                            ))}
                            <td className="py-1.5 text-right font-bold text-slate-900 dark:text-white">
                              {match.awayScore}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
