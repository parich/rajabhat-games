import { useState } from 'react';
import { BarChart3, Search, Table2 } from 'lucide-react';
import type { Locale, SportCategory, SportMedalEntry, University } from '../types/games';
import { getCopy } from '../data/translations';
import { computeMedalStandings } from '../utils/gamesLogic';
import { UniversityCrest } from './UniversityCrest';

interface MedalTableSectionProps {
  locale: Locale;
  universities: University[];
  medalEntries: SportMedalEntry[];
  sports: SportCategory[];
}

export function MedalTableSection({
  locale,
  universities,
  medalEntries,
  sports,
}: MedalTableSectionProps) {
  const t = getCopy(locale);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState('ALL');
  const [viewMode, setViewMode] = useState<'table' | 'chart'>('table');

  const rows = computeMedalStandings(universities, medalEntries, {
    sportId: selectedSport,
    searchQuery,
  });

  const maxTotal = Math.max(1, ...rows.map((r) => r.total));

  return (
    <section
      id="medals"
      className="scroll-mt-20 border-b border-slate-200/80 bg-[#F8FAFC] py-16 dark:border-slate-800/80 dark:bg-[#090D16]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.medals.heading}
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
              {t.medals.subheading}
            </p>
          </div>

          {/* View Mode Segmented Control */}
          <div
            role="tablist"
            aria-label={locale === 'th' ? 'รูปแบบการแสดงผลเหรียญรางวัล' : 'Medal display view'}
            className="inline-flex self-start rounded-xl bg-slate-200/70 p-1 lg:self-auto dark:bg-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'table'}
              onClick={() => setViewMode('table')}
              className={`inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold transition-colors duration-150 ${
                viewMode === 'table'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.medals.tableView}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'chart'}
              onClick={() => setViewMode('chart')}
              className={`inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold transition-colors duration-150 ${
                viewMode === 'chart'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.medals.chartView}</span>
            </button>
          </div>
        </div>

        {/* Search & Sport Filter Controls */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#111827]">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="medal-search-input" className="sr-only">
              {t.medals.searchPlaceholder}
            </label>
            <input
              id="medal-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.medals.searchPlaceholder}
              className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#065F46] dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
            />
          </div>

          <div className="sm:w-64">
            <label htmlFor="medal-sport-select" className="sr-only">
              {t.medals.allSportsFilter}
            </label>
            <select
              id="medal-sport-select"
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="ALL">{t.medals.allSportsFilter}</option>
              {sports.map((sport) => (
                <option key={sport.id} value={sport.id}>
                  {sport.name[locale]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Medal Table or Bar Comparison */}
        {rows.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center dark:border-slate-800 dark:bg-[#111827]">
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              {t.medals.emptySearch}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedSport('ALL');
              }}
              className="mt-4 inline-flex h-10 items-center rounded-xl bg-[#065F46] px-4 text-sm font-semibold text-white hover:bg-[#0F766E]"
            >
              {t.medals.resetSearch}
            </button>
          </div>
        ) : viewMode === 'table' ? (
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
                    <th className="w-24 px-5 py-3.5">{t.medals.colRank}</th>
                    <th className="px-5 py-3.5">{t.medals.colUniversity}</th>
                    <th className="w-24 px-4 py-3.5 text-right text-[#B45309] dark:text-[#F59E0B]">
                      {t.medals.colGold}
                    </th>
                    <th className="w-24 px-4 py-3.5 text-right text-slate-600 dark:text-slate-300">
                      {t.medals.colSilver}
                    </th>
                    <th className="w-24 px-4 py-3.5 text-right text-[#9A3412] dark:text-[#FDBA74]">
                      {t.medals.colBronze}
                    </th>
                    <th className="w-24 px-5 py-3.5 text-right text-slate-900 dark:text-white">
                      {t.medals.colTotal}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {rows.map((row) => {
                    const podiumBg =
                      row.rank === 1
                        ? 'bg-[#F59E0B]/[0.06] dark:bg-[#F59E0B]/[0.08]'
                        : row.rank === 2
                          ? 'bg-slate-100/70 dark:bg-slate-800/40'
                          : row.rank === 3
                            ? 'bg-amber-900/[0.04] dark:bg-amber-900/[0.08]'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/40';

                    const trendSymbol =
                      row.university.trend === 'up'
                        ? '▲'
                        : row.university.trend === 'down'
                          ? '▼'
                          : '—';
                    const trendColor =
                      row.university.trend === 'up'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : row.university.trend === 'down'
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-slate-400';

                    return (
                      <tr key={row.university.code} className={`transition-colors ${podiumBg}`}>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2 font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-white">
                            <span
                              className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs ${
                                row.rank === 1
                                  ? 'bg-[#F59E0B] text-slate-950'
                                  : row.rank === 2
                                    ? 'bg-slate-300 text-slate-900 dark:bg-slate-600 dark:text-white'
                                    : row.rank === 3
                                      ? 'bg-amber-700 text-white'
                                      : 'text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              {row.rank}
                            </span>
                            <span
                              className={`text-[11px] ${trendColor}`}
                              aria-label={
                                row.university.trend === 'up'
                                  ? 'Rank up'
                                  : row.university.trend === 'down'
                                    ? 'Rank down'
                                    : 'Rank unchanged'
                              }
                            >
                              {trendSymbol}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <UniversityCrest university={row.university} size="sm" />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                                {row.university.name[locale]}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                {row.university.code}
                                <span aria-hidden="true" className="mx-1.5">
                                  ·
                                </span>
                                {row.university.province[locale]}
                                {row.university.isHost && (
                                  <>
                                    <span aria-hidden="true" className="mx-1.5">
                                      ·
                                    </span>
                                    <span className="font-semibold text-[#065F46] dark:text-[#34D399]">
                                      {t.medals.hostLabel}
                                    </span>
                                  </>
                                )}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-base font-bold text-[#B45309] tabular-nums dark:text-[#F59E0B]">
                          {row.gold}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-base font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                          {row.silver}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-base font-semibold text-[#9A3412] tabular-nums dark:text-[#FDBA74]">
                          {row.bronze}
                        </td>
                        <td className="px-5 py-3.5 text-right font-mono text-base font-bold text-slate-900 tabular-nums dark:text-white">
                          {row.total}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Visual Bar Comparison Analytics View */
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {t.medals.chartNote}
              </p>
              <div className="flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#F59E0B]" aria-hidden="true" />
                  {t.medals.colGold}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-slate-400" aria-hidden="true" />
                  {t.medals.colSilver}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-amber-700" aria-hidden="true" />
                  {t.medals.colBronze}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {rows.map((row) => {
                const goldPct = (row.gold / maxTotal) * 100;
                const silverPct = (row.silver / maxTotal) * 100;
                const bronzePct = (row.bronze / maxTotal) * 100;
                return (
                  <div
                    key={row.university.code}
                    className="grid grid-cols-1 items-center gap-2 sm:grid-cols-12 sm:gap-4"
                  >
                    <div className="flex items-center gap-2.5 sm:col-span-4">
                      <span className="w-6 font-mono text-xs font-bold text-slate-500 tabular-nums dark:text-slate-400">
                        #{row.rank}
                      </span>
                      <UniversityCrest university={row.university} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          {row.university.shortName[locale]}
                        </p>
                        <p className="font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                          {row.gold}G · {row.silver}S · {row.bronze}B
                        </p>
                      </div>
                    </div>

                    <div className="sm:col-span-7">
                      <div className="flex h-6 w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                        {goldPct > 0 && (
                          <div
                            style={{ width: `${goldPct}%` }}
                            className="h-full bg-[#F59E0B] transition-all duration-300"
                            title={`${t.medals.colGold}: ${row.gold}`}
                          />
                        )}
                        {silverPct > 0 && (
                          <div
                            style={{ width: `${silverPct}%` }}
                            className="h-full bg-slate-400 transition-all duration-300 dark:bg-slate-500"
                            title={`${t.medals.colSilver}: ${row.silver}`}
                          />
                        )}
                        {bronzePct > 0 && (
                          <div
                            style={{ width: `${bronzePct}%` }}
                            className="h-full bg-amber-700 transition-all duration-300"
                            title={`${t.medals.colBronze}: ${row.bronze}`}
                          />
                        )}
                      </div>
                    </div>

                    <div className="text-right font-mono text-sm font-bold text-slate-900 tabular-nums sm:col-span-1 dark:text-white">
                      {row.total}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
