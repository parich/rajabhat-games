import { useMemo, useState } from 'react';
import {
  ExternalLink,
  Eye,
  Flame,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Radio,
  Tv,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  LiveStreamChannel,
  LiveStreamStatus,
  Locale,
  MatchItem,
  SportCategory,
  University,
  Venue,
} from '../types/games';
import { getCopy } from '../data/translations';
import { filterLiveStreams, selectActiveStream } from '../utils/gamesLogic';
import { SafeImage } from './SafeImage';
import { UniversityCrest } from './UniversityCrest';

interface LiveStreamingSectionProps {
  locale: Locale;
  channels: LiveStreamChannel[];
  matches: MatchItem[];
  universities: University[];
  sports: SportCategory[];
  venues: Venue[];
}

export function LiveStreamingSection({
  locale,
  channels,
  matches,
  universities,
  sports,
  venues,
}: LiveStreamingSectionProps) {
  const t = getCopy(locale);
  const [statusFilter, setStatusFilter] = useState<'ALL' | LiveStreamStatus>('ALL');
  const [activeChannelId, setActiveChannelId] = useState<string>(channels[0]?.id ?? 'ch-1');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [quality, setQuality] = useState<'1080p60' | '720p'>('1080p60');
  const [theaterMode, setTheaterMode] = useState(false);

  const uniByCode = useMemo(
    () => new Map(universities.map((u) => [u.code, u])),
    [universities]
  );
  const sportById = useMemo(
    () => new Map(sports.map((s) => [s.id, s])),
    [sports]
  );
  const venueById = useMemo(
    () => new Map(venues.map((v) => [v.id, v])),
    [venues]
  );
  const matchById = useMemo(
    () => new Map(matches.map((m) => [m.id, m])),
    [matches]
  );

  const filteredChannels = useMemo(
    () => filterLiveStreams(channels, statusFilter),
    [channels, statusFilter]
  );

  const activeChannel = useMemo(
    () => selectActiveStream(filteredChannels, activeChannelId) ?? selectActiveStream(channels, activeChannelId),
    [filteredChannels, channels, activeChannelId]
  );

  if (!activeChannel) return null;

  const activeMatch = activeChannel.matchId ? matchById.get(activeChannel.matchId) : undefined;
  const activeVenue = venueById.get(activeChannel.venueId);
  const activeSport = sportById.get(activeChannel.sportId);
  const homeUni = activeMatch ? uniByCode.get(activeMatch.homeCode) : undefined;
  const awayUni = activeMatch ? uniByCode.get(activeMatch.awayCode) : undefined;

  const liveCount = channels.filter((c) => c.status === 'LIVE').length;
  const upcomingCount = channels.filter((c) => c.status === 'UPCOMING').length;

  const filterTabs: { id: 'ALL' | LiveStreamStatus; label: string; count: number }[] = [
    { id: 'ALL', label: t.livestream.filterAll, count: channels.length },
    { id: 'LIVE', label: t.livestream.filterLive, count: liveCount },
    { id: 'UPCOMING', label: t.livestream.filterUpcoming, count: upcomingCount },
  ];

  const handleSelectChannel = (channelId: string) => {
    setActiveChannelId(channelId);
    setIsPlaying(true);
  };

  return (
    <section
      id="livestream"
      className="scroll-mt-20 border-b border-slate-200/80 bg-[#F8FAFC] py-16 dark:border-slate-800/80 dark:bg-[#090D16]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Section Header + Filter Tabs */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#065F46] dark:text-[#F59E0B]">
              <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.livestream.mascotCallout}</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.livestream.heading}
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
              {t.livestream.subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={locale === 'th' ? 'กรองช่องถ่ายทอดสดตามสถานะ' : 'Filter live stream channels'}
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl bg-slate-200/70 p-1 lg:self-auto dark:bg-slate-800"
          >
            {filterTabs.map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums dark:text-slate-400">
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Multi-Venue Broadcast Stage + 1-Click Switcher */}
        <div
          className={`mt-8 grid grid-cols-1 gap-6 ${
            theaterMode ? 'lg:grid-cols-12' : 'lg:grid-cols-12'
          }`}
        >
          {/* Featured Live Broadcast Player */}
          <div className={theaterMode ? 'lg:col-span-12' : 'lg:col-span-8'}>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#111827]">
              {/* 16:9 Broadcast Viewport */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                <SafeImage
                  src={activeChannel.thumbnail}
                  alt={activeChannel.title[locale]}
                  className={`h-full w-full object-cover transition-all duration-500 ${
                    isPlaying ? 'scale-100 opacity-95' : 'scale-[1.02] opacity-60'
                  }`}
                  fallbackTitle={activeChannel.title[locale]}
                  fallbackSubtitle={activeChannel.channelNumber}
                />

                {/* Cinematic Broadcast Gradient Scrim */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/65" />

                {/* Top Broadcast HUD */}
                <div className="absolute inset-x-0 top-0 flex flex-wrap items-start justify-between gap-3 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-white">
                    <span className="font-mono tracking-wide text-[#FDE68A]">
                      {activeChannel.channelNumber}
                    </span>
                    <span aria-hidden="true" className="text-white/40">
                      ·
                    </span>
                    {activeChannel.status === 'LIVE' ? (
                      <span className="inline-flex items-center gap-1.5 text-white">
                        <span
                          className="h-2 w-2 rounded-full bg-[#DC2626] animate-pulse"
                          aria-hidden="true"
                        />
                        <span className="tracking-wide uppercase">{t.livestream.liveNow}</span>
                      </span>
                    ) : (
                      <span className="tracking-wide text-amber-300 uppercase">
                        {t.livestream.upcomingLabel} · {activeChannel.startTime}
                      </span>
                    )}
                    <span aria-hidden="true" className="hidden text-white/40 sm:inline">
                      ·
                    </span>
                    <span className="hidden text-slate-200 sm:inline">
                      {activeChannel.platformLabel}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium text-white">
                    <Eye className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                    <span className="font-mono font-semibold tabular-nums">
                      {activeChannel.viewers.toLocaleString()}
                    </span>
                    <span className="text-slate-300">
                      {activeChannel.status === 'LIVE'
                        ? t.livestream.viewersUnit
                        : t.livestream.waitingUnit}
                    </span>
                  </div>
                </div>

                {/* Center Pause / Upcoming Overlay */}
                {(!isPlaying || activeChannel.status === 'UPCOMING') && (
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      aria-label={isPlaying ? t.livestream.pauseLabel : t.livestream.playLabel}
                      className="inline-flex items-center gap-2.5 rounded-2xl bg-slate-950/80 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-[#065F46]"
                    >
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      <span>
                        {activeChannel.status === 'UPCOMING'
                          ? `${t.livestream.upcomingNotice} ${activeChannel.startTime}`
                          : t.livestream.playLabel}
                      </span>
                    </button>
                  </div>
                )}

                {/* Bottom Broadcast Scoreboard & Venue Info Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-300">
                        {activeSport?.name[locale]} · {activeVenue?.name[locale] ?? activeChannel.subtitle[locale]}
                      </p>
                      <h3 className="mt-1 truncate text-lg font-bold tracking-tight text-white sm:text-xl">
                        {activeChannel.title[locale]}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {activeChannel.subtitle[locale]}
                      </p>
                    </div>

                    {/* Synced Real-Time Broadcast Score Bug */}
                    {activeMatch && homeUni && awayUni && (
                      <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-white backdrop-blur-md">
                        <div className="flex items-center gap-2">
                          <UniversityCrest university={homeUni} size="sm" />
                          <span className="font-mono text-xs font-bold">{homeUni.code}</span>
                        </div>
                        <div className="font-mono text-lg font-bold tracking-tight tabular-nums">
                          {activeMatch.status === 'UPCOMING'
                            ? activeMatch.time
                            : `${activeMatch.homeScore} – ${activeMatch.awayScore}`}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold">{awayUni.code}</span>
                          <UniversityCrest university={awayUni} size="sm" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Player Control Deck */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 px-4 py-3.5 sm:px-5 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? t.livestream.pauseLabel : t.livestream.playLabel}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#065F46] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E] dark:bg-[#0F766E] dark:hover:bg-[#065F46]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.livestream.pauseLabel}</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>{t.livestream.playLabel}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsMuted((prev) => !prev)}
                    aria-pressed={isMuted}
                    aria-label={isMuted ? t.livestream.unmuteLabel : t.livestream.muteLabel}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>{t.livestream.unmuteLabel}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[#065F46] dark:text-[#34D399]" aria-hidden="true" />
                        <span>{t.livestream.muteLabel}</span>
                      </>
                    )}
                  </button>

                  {/* Resolution Switcher */}
                  <div
                    role="group"
                    aria-label={locale === 'th' ? 'ความละเอียดวิดีโอ' : 'Stream resolution'}
                    className="inline-flex items-center rounded-xl bg-slate-100 p-0.5 dark:bg-slate-800"
                  >
                    {(['1080p60', '720p'] as const).map((res) => (
                      <button
                        key={res}
                        type="button"
                        aria-pressed={quality === res}
                        onClick={() => setQuality(res)}
                        className={`h-8 rounded-lg px-2.5 font-mono text-[11px] font-semibold transition-colors ${
                          quality === res
                            ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                            : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {res}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setTheaterMode((prev) => !prev)}
                    aria-pressed={theaterMode}
                    className="hidden h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 lg:inline-flex dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {theaterMode ? (
                      <>
                        <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.livestream.theaterOff}</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.livestream.theaterOn}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <a
                    href="#live"
                    className="text-slate-600 transition-colors hover:text-[#065F46] dark:text-slate-400 dark:hover:text-[#F59E0B]"
                  >
                    {t.livestream.syncScoreLink}
                  </a>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                    ·
                  </span>
                  <a
                    href={activeChannel.streamUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#065F46] hover:underline dark:text-[#34D399]"
                  >
                    <Tv className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.livestream.watchExternal}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 1-Click Multi-Venue Channel Switcher */}
          <div className={theaterMode ? 'lg:col-span-12' : 'lg:col-span-4'}>
            <div className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-3.5 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Radio className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {t.livestream.channelsTitle}
                  </h3>
                </div>
                <span className="font-mono text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  {filteredChannels.length} {locale === 'th' ? 'สนาม' : 'feeds'}
                </span>
              </div>

              <div
                className={`mt-3.5 grid gap-2.5 ${
                  theaterMode ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
                }`}
              >
                {filteredChannels.map((channel) => {
                  const isSelected = channel.id === activeChannel.id;
                  const chMatch = channel.matchId ? matchById.get(channel.matchId) : undefined;
                  const chVenue = venueById.get(channel.venueId);

                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => handleSelectChannel(channel.id)}
                      aria-current={isSelected ? 'true' : undefined}
                      className={`group flex items-center gap-3 rounded-2xl border p-2.5 text-left transition-all duration-150 ${
                        isSelected
                          ? 'border-[#065F46] bg-[#065F46]/[0.06] dark:border-[#F59E0B] dark:bg-[#F59E0B]/[0.08]'
                          : 'border-slate-200/80 bg-[#F8FAFC] hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-[#0D1320] dark:hover:border-slate-700'
                      }`}
                    >
                      {/* Channel Thumbnail */}
                      <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-900">
                        <SafeImage
                          src={channel.thumbnail}
                          alt={channel.title[locale]}
                          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                          fallbackTitle={channel.channelNumber}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 to-transparent" />
                        <span className="absolute bottom-1 left-1.5 font-mono text-[10px] font-bold text-white">
                          {channel.channelNumber}
                        </span>
                      </div>

                      {/* Channel Metadata */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          {channel.status === 'LIVE' ? (
                            <span className="inline-flex items-center gap-1.5 font-semibold text-[#DC2626] dark:text-[#F87171]">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-[#DC2626] animate-pulse"
                                aria-hidden="true"
                              />
                              <span>{t.livestream.liveNow}</span>
                            </span>
                          ) : (
                            <span className="font-semibold text-amber-700 dark:text-amber-400">
                              {channel.startTime}
                            </span>
                          )}
                          <span className="font-mono text-slate-500 tabular-nums dark:text-slate-400">
                            {channel.viewers.toLocaleString()}
                          </span>
                        </div>

                        <p className="mt-0.5 truncate text-xs font-bold text-slate-900 dark:text-white">
                          {channel.title[locale]}
                        </p>

                        <div className="mt-0.5 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="truncate">
                            {chVenue?.name[locale] ?? channel.subtitle[locale]}
                          </span>
                          {chMatch && chMatch.status === 'LIVE' && (
                            <span className="shrink-0 font-mono font-bold text-slate-900 tabular-nums dark:text-white">
                              {chMatch.homeScore}–{chMatch.awayScore}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
