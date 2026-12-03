/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import type {
  Locale,
  MatchItem,
  MatchStatus,
  MediaItem,
  NewsArticle,
  RegistrationFormInput,
  RegistrationRecord,
} from './types/games';
import {
  INITIAL_MATCHES,
  LIVE_STREAM_CHANNELS,
  MEDIA_ITEMS,
  NEWS_ARTICLES,
  SPORT_MEDAL_ENTRIES,
  SPORTS_CATEGORIES,
  TIMELINE_MILESTONES,
  UNIVERSITIES,
  VENUES,
} from './data/gamesData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { QuickAccessHub } from './components/QuickAccessHub';
import { LiveStreamingSection } from './components/LiveStreamingSection';
import { MatchAndLiveSection } from './components/MatchAndLiveSection';
import { MedalTableSection } from './components/MedalTableSection';
import { SportsAndVenuesSection } from './components/SportsAndVenuesSection';
import { TimelineAndNewsSection } from './components/TimelineAndNewsSection';
import { MediaSponsorsContactSection } from './components/MediaSponsorsContactSection';
import { Footer } from './components/Footer';
import {
  BlueprintModal,
  LineQrModal,
  MediaLightboxModal,
  NewsReaderModal,
  RegistrationModal,
} from './components/Modals';
import { OpeningCountdownPopup } from './components/OpeningCountdownPopup';

export default function App() {
  const [locale, setLocale] = useState<Locale>('th');
  const [isDark, setIsDark] = useState(false);

  // Live Matches & Interactive Filters
  const [matches, setMatches] = useState<MatchItem[]>(INITIAL_MATCHES);
  const [syncCounter, setSyncCounter] = useState(0);
  const [selectedSportId, setSelectedSportId] = useState('ALL');
  const [selectedUniversityCode, setSelectedUniversityCode] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState<'ALL' | MatchStatus>('ALL');
  const [selectedVenueId, setSelectedVenueId] = useState('ALL');

  // Session Registrations State (updates KPI count and shows digital passes)
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>([]);

  // Modal States
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [blueprintOpen, setBlueprintOpen] = useState(false);
  const [lineQrOpen, setLineQrOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [activeMedia, setActiveMedia] = useState<MediaItem | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const handleSelectSportSchedule = (sportId: string) => {
    setSelectedSportId(sportId);
    setSelectedVenueId('ALL');
    setSelectedStatus('ALL');
    document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectVenueSchedule = (venueId: string) => {
    setSelectedVenueId(venueId);
    setSelectedSportId('ALL');
    setSelectedStatus('ALL');
    document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSelectedSportId('ALL');
    setSelectedUniversityCode('ALL');
    setSelectedStatus('ALL');
    setSelectedVenueId('ALL');
  };

  const handleSimulateLiveRefresh = () => {
    const nextTick = syncCounter + 1;
    setSyncCounter(nextTick);
    const minuteStamp = 23 + (nextTick % 35);
    const updatedClock = `17:${String(minuteStamp).padStart(2, '0')}`;

    setMatches((prev) =>
      prev.map((m) => {
        if (m.status !== 'LIVE') return m;
        if (m.id === 'match-fb-01') {
          const min = Math.min(90, 68 + nextTick * 2);
          return {
            ...m,
            progressLabel: { th: `ครึ่งหลัง ${min}'`, en: `2nd Half ${min}'` },
            lastUpdated: updatedClock,
          };
        }
        if (m.id === 'match-bb-04') {
          const addHome = nextTick % 2 === 1 ? 2 : 0;
          const addAway = nextTick % 2 === 0 ? 3 : 0;
          return {
            ...m,
            homeScore: m.homeScore + addHome,
            awayScore: m.awayScore + addAway,
            lastUpdated: updatedClock,
          };
        }
        if (m.id === 'match-tk-03') {
          const addHome = nextTick % 2 === 1 ? 1 : 0;
          const addAway = nextTick % 2 === 0 ? 1 : 0;
          const lastPeriods = m.periods ? [...m.periods] : [];
          if (lastPeriods.length > 0) {
            const p = lastPeriods[lastPeriods.length - 1];
            const nh = p.home + addHome;
            const na = p.away + addAway;
            lastPeriods[lastPeriods.length - 1] = { ...p, home: nh, away: na };
            return {
              ...m,
              periods: lastPeriods,
              progressLabel: {
                th: `เซตที่ 3 (${nh}-${na})`,
                en: `Set 3 (${nh}-${na})`,
              },
              lastUpdated: updatedClock,
            };
          }
        }
        return { ...m, lastUpdated: updatedClock };
      })
    );
  };

  const handleRegister = (input: RegistrationFormInput): RegistrationRecord => {
    const seq = String(registrations.length + 1).padStart(4, '0');
    const record: RegistrationRecord = {
      ...input,
      id: `RMU47-${input.universityCode}-${seq}`,
      submittedAt: new Date().toISOString(),
    };
    setRegistrations((prev) => [record, ...prev]);
    return record;
  };

  const lastSyncedLabel = `17:${String(23 + (syncCounter % 35)).padStart(2, '0')} ICT`;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] transition-colors duration-200 dark:bg-[#090D16] dark:text-[#F8FAFC]">
      <Navbar
        locale={locale}
        isDark={isDark}
        onToggleLocale={setLocale}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenRegistration={() => setRegistrationOpen(true)}
      />

      <main>
        <HeroSection
          locale={locale}
          onOpenBlueprint={() => setBlueprintOpen(true)}
          registeredCount={registrations.length}
        />

        <QuickAccessHub
          locale={locale}
          onOpenRegistration={() => setRegistrationOpen(true)}
          onOpenBlueprint={() => setBlueprintOpen(true)}
        />

        <LiveStreamingSection
          locale={locale}
          channels={LIVE_STREAM_CHANNELS}
          matches={matches}
          universities={UNIVERSITIES}
          sports={SPORTS_CATEGORIES}
          venues={VENUES}
        />

        <MatchAndLiveSection
          locale={locale}
          matches={matches}
          universities={UNIVERSITIES}
          sports={SPORTS_CATEGORIES}
          venues={VENUES}
          selectedSportId={selectedSportId}
          selectedUniversityCode={selectedUniversityCode}
          selectedStatus={selectedStatus}
          selectedVenueId={selectedVenueId}
          onChangeSport={setSelectedSportId}
          onChangeUniversity={setSelectedUniversityCode}
          onChangeStatus={setSelectedStatus}
          onClearVenue={() => setSelectedVenueId('ALL')}
          onResetFilters={handleResetFilters}
          onSimulateLiveRefresh={handleSimulateLiveRefresh}
          lastSyncedLabel={lastSyncedLabel}
        />

        <MedalTableSection
          locale={locale}
          universities={UNIVERSITIES}
          medalEntries={SPORT_MEDAL_ENTRIES}
          sports={SPORTS_CATEGORIES}
        />

        <SportsAndVenuesSection
          locale={locale}
          sports={SPORTS_CATEGORIES}
          venues={VENUES}
          onSelectSportSchedule={handleSelectSportSchedule}
          onSelectVenueSchedule={handleSelectVenueSchedule}
        />

        <TimelineAndNewsSection
          locale={locale}
          milestones={TIMELINE_MILESTONES}
          articles={NEWS_ARTICLES}
          onSelectArticle={setActiveArticle}
        />

        <MediaSponsorsContactSection
          locale={locale}
          mediaItems={MEDIA_ITEMS}
          universities={UNIVERSITIES}
          venues={VENUES}
          onSelectMedia={setActiveMedia}
          onOpenLineQr={() => setLineQrOpen(true)}
          onSelectVenueSchedule={handleSelectVenueSchedule}
        />
      </main>

      <Footer
        locale={locale}
        onOpenRegistration={() => setRegistrationOpen(true)}
        onOpenBlueprint={() => setBlueprintOpen(true)}
        onOpenLineQr={() => setLineQrOpen(true)}
      />

      {/* Interactive Modals */}
      <RegistrationModal
        open={registrationOpen}
        locale={locale}
        universities={UNIVERSITIES}
        sports={SPORTS_CATEGORIES}
        registrations={registrations}
        onClose={() => setRegistrationOpen(false)}
        onRegister={handleRegister}
      />

      <BlueprintModal
        open={blueprintOpen}
        locale={locale}
        onClose={() => setBlueprintOpen(false)}
      />

      <LineQrModal
        open={lineQrOpen}
        locale={locale}
        onClose={() => setLineQrOpen(false)}
      />

      <NewsReaderModal
        article={activeArticle}
        locale={locale}
        onClose={() => setActiveArticle(null)}
      />

      <MediaLightboxModal
        item={activeMedia}
        locale={locale}
        onClose={() => setActiveMedia(null)}
      />

      <OpeningCountdownPopup locale={locale} />
    </div>
  );
}
