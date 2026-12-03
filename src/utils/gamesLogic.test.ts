import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COUNTDOWN_POPUP_SUPPRESS_MS,
  computeCountdown,
  computeMedalStandings,
  filterLiveStreams,
  filterMatches,
  getMatchWinnerSide,
  getNextCarouselIndex,
  getVisibleCarouselItems,
  selectActiveStream,
  shouldShowCountdownPopup,
  validateRegistrationForm,
  validateSupportForm,
} from './gamesLogic';
import type {
  LiveStreamChannel,
  MatchItem,
  SportMedalEntry,
  University,
} from '../types/games';

const SAMPLE_UNIVERSITIES: University[] = [
  {
    code: 'RMU',
    name: { th: 'มหาวิทยาลัยราชภัฏมหาสารคาม', en: 'Rajabhat Maha Sarakham University' },
    shortName: { th: 'มรภ.มหาสารคาม', en: 'Mahasarakham' },
    province: { th: 'มหาสารคาม', en: 'Maha Sarakham' },
    primaryColor: '#FF0000',
    accentColor: '#00A651',
    website: 'https://www.rmu.ac.th',
    isHost: true,
    trend: 'up',
  },
  {
    code: 'UBRU',
    name: { th: 'มหาวิทยาลัยราชภัฏอุบลราชธานี', en: 'Ubon Ratchathani Rajabhat University' },
    shortName: { th: 'มรภ.อุบลราชธานี', en: 'Ubon Ratchathani' },
    province: { th: 'อุบลราชธานี', en: 'Ubon Ratchathani' },
    primaryColor: '#16A34A',
    accentColor: '#A3A3A3',
    website: 'https://www.ubru.ac.th',
    trend: 'same',
  },
  {
    code: 'UDRU',
    name: { th: 'มหาวิทยาลัยราชภัฏอุดรธานี', en: 'Udon Thani Rajabhat University' },
    shortName: { th: 'มรภ.อุดรธานี', en: 'Udon Thani' },
    province: { th: 'อุดรธานี', en: 'Udon Thani' },
    primaryColor: '#2563EB',
    accentColor: '#60A5FA',
    website: 'https://www.udru.ac.th',
    trend: 'down',
  },
];

const SAMPLE_MEDALS: SportMedalEntry[] = [
  { universityCode: 'RMU', sportId: 'athletics', gold: 6, silver: 4, bronze: 2 },
  { universityCode: 'RMU', sportId: 'football', gold: 1, silver: 0, bronze: 0 },
  { universityCode: 'UBRU', sportId: 'athletics', gold: 4, silver: 5, bronze: 3 },
  { universityCode: 'UBRU', sportId: 'football', gold: 3, silver: 1, bronze: 0 },
  { universityCode: 'UDRU', sportId: 'athletics', gold: 7, silver: 2, bronze: 1 },
];

const SAMPLE_MATCHES: MatchItem[] = [
  {
    id: 'm1',
    sportId: 'football',
    stage: { th: 'รอบรองชนะเลิศ', en: 'Semifinal' },
    dateLabel: { th: '18 ม.ค. 2570', en: '18 Jan 2027' },
    time: '16:00',
    venueId: 'rmu-stadium',
    homeCode: 'RMU',
    awayCode: 'UBRU',
    homeScore: 2,
    awayScore: 1,
    status: 'LIVE',
    progressLabel: { th: 'ครึ่งหลัง 68\'', en: '2nd Half 68\'' },
    lastUpdated: '17:18',
  },
  {
    id: 'm2',
    sportId: 'volleyball',
    stage: { th: 'รอบแบ่งกลุ่ม', en: 'Group Stage' },
    dateLabel: { th: '18 ม.ค. 2570', en: '18 Jan 2027' },
    time: '18:30',
    venueId: 'rmu-gym',
    homeCode: 'UDRU',
    awayCode: 'UBRU',
    homeScore: 0,
    awayScore: 0,
    status: 'UPCOMING',
    progressLabel: { th: 'เริ่ม 18:30 น.', en: 'Starts 18:30' },
    lastUpdated: '17:00',
  },
];

test('computeCountdown calculates exact days, hours, minutes, and seconds', () => {
  const now = Date.UTC(2027, 0, 1, 0, 0, 0);
  const target = Date.UTC(2027, 0, 16, 4, 30, 15);
  const parts = computeCountdown(target, now);
  assert.deepEqual(parts, {
    days: 15,
    hours: 4,
    minutes: 30,
    seconds: 15,
    isStarted: false,
  });
});

test('computeCountdown clamps past targets to zero and marks started', () => {
  const parts = computeCountdown(1000, 2000);
  assert.deepEqual(parts, { days: 0, hours: 0, minutes: 0, seconds: 0, isStarted: true });
});

test('computeMedalStandings ranks by Gold then Silver then Bronze and preserves global rank on search', () => {
  // Overall totals:
  // RMU: 7G 4S 2B (13)
  // UBRU: 7G 6S 3B (16) -> beats RMU on Silver!
  // UDRU: 7G 2S 1B (10)
  const overall = computeMedalStandings(SAMPLE_UNIVERSITIES, SAMPLE_MEDALS, {
    sportId: 'ALL',
    searchQuery: '',
  });
  assert.deepEqual(
    overall.map((r) => [r.rank, r.university.code, r.gold, r.silver, r.total]),
    [
      [1, 'UBRU', 7, 6, 16],
      [2, 'RMU', 7, 4, 13],
      [3, 'UDRU', 7, 2, 10],
    ]
  );

  // Sport filter recalculates rank for athletics only (UDRU leads with 7G)
  const athletics = computeMedalStandings(SAMPLE_UNIVERSITIES, SAMPLE_MEDALS, {
    sportId: 'athletics',
    searchQuery: '',
  });
  assert.equal(athletics[0].university.code, 'UDRU');
  assert.equal(athletics[0].rank, 1);

  // Search preserves rank from the full table
  const searched = computeMedalStandings(SAMPLE_UNIVERSITIES, SAMPLE_MEDALS, {
    sportId: 'ALL',
    searchQuery: 'มหาสารคาม',
  });
  assert.equal(searched.length, 1);
  assert.equal(searched[0].university.code, 'RMU');
  assert.equal(searched[0].rank, 2);
});

test('filterMatches filters accurately by sport, university, status, and venue', () => {
  const bySport = filterMatches(SAMPLE_MATCHES, {
    sportId: 'football',
    universityCode: 'ALL',
    status: 'ALL',
  });
  assert.equal(bySport.length, 1);
  assert.equal(bySport[0].id, 'm1');

  const byUniAndStatus = filterMatches(SAMPLE_MATCHES, {
    sportId: 'ALL',
    universityCode: 'UBRU',
    status: 'UPCOMING',
  });
  assert.equal(byUniAndStatus.length, 1);
  assert.equal(byUniAndStatus[0].id, 'm2');

  assert.equal(getMatchWinnerSide(SAMPLE_MATCHES[0]), 'home');
  assert.equal(getMatchWinnerSide(SAMPLE_MATCHES[1]), 'tie');
});

test('validateRegistrationForm rejects incomplete inputs and accepts valid submissions', () => {
  const invalid = validateRegistrationForm(
    {
      fullName: 'A',
      universityCode: '',
      role: 'athlete',
      sportId: '',
      email: 'not-an-email',
      studentOrStaffId: '12',
    },
    'th'
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.universityCode);
  assert.ok(invalid.errors.sportId);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.studentOrStaffId);

  const valid = validateRegistrationForm(
    {
      fullName: 'ธนากร สุขสวัสดิ์',
      universityCode: 'RMU',
      role: 'athlete',
      sportId: 'football',
      email: 'thanakorn@rmu.ac.th',
      studentOrStaffId: '66010112045',
    },
    'th'
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateSupportForm validates contact name, email, and message length', () => {
  const bad = validateSupportForm(
    { name: '', email: 'bad', topic: 'schedule', message: 'short' },
    'en'
  );
  assert.equal(bad.valid, false);
  assert.equal(Object.keys(bad.errors).length, 3);

  const good = validateSupportForm(
    {
      name: 'Nattapong',
      email: 'nattapong@rmu.ac.th',
      topic: 'venue',
      message: 'Where is the shuttle drop-off point for the RMU Main Stadium?',
    },
    'en'
  );
  assert.equal(good.valid, true);
});

const SAMPLE_STREAMS: LiveStreamChannel[] = [
  {
    id: 'ch-up',
    channelNumber: 'CH 01',
    venueId: 'rmu-aquatics',
    sportId: 'swimming',
    title: { th: 'ว่ายน้ำ 50 ม.', en: '50m Swimming' },
    subtitle: { th: 'สระว่ายน้ำ', en: 'Aquatics Center' },
    status: 'UPCOMING',
    viewers: 320,
    thumbnail: '/img/pool.jpg',
    streamUrl: 'https://youtube.com',
    platformLabel: 'RMU Channel',
    startTime: '19:15',
  },
  {
    id: 'ch-live-1',
    channelNumber: 'CH 02',
    venueId: 'rmu-stadium',
    matchId: 'm1',
    sportId: 'football',
    title: { th: 'ฟุตบอลชาย', en: 'Men Football' },
    subtitle: { th: 'สนามกีฬากลาง', en: 'Central Stadium' },
    status: 'LIVE',
    viewers: 3420,
    thumbnail: '/img/stadium.jpg',
    streamUrl: 'https://youtube.com',
    platformLabel: 'RMU Channel',
    startTime: '16:00',
  },
  {
    id: 'ch-live-2',
    channelNumber: 'CH 03',
    venueId: 'rmu-esports-hall',
    sportId: 'esports',
    title: { th: 'อีสปอร์ต RoV', en: 'Esports RoV' },
    subtitle: { th: 'หอประชุม 80 พรรษา', en: '80th Auditorium' },
    status: 'LIVE',
    viewers: 4190,
    thumbnail: '/img/esports.jpg',
    streamUrl: 'https://youtube.com',
    platformLabel: 'RMU Esports Live',
    startTime: '17:00',
  },
];

test('filterLiveStreams filters multi-venue channels by LIVE, UPCOMING, and ALL', () => {
  assert.equal(filterLiveStreams(SAMPLE_STREAMS, 'ALL').length, 3);
  const liveOnly = filterLiveStreams(SAMPLE_STREAMS, 'LIVE');
  assert.deepEqual(
    liveOnly.map((s) => s.id),
    ['ch-live-1', 'ch-live-2']
  );
  const upcomingOnly = filterLiveStreams(SAMPLE_STREAMS, 'UPCOMING');
  assert.deepEqual(
    upcomingOnly.map((s) => s.id),
    ['ch-up']
  );
});

test('selectActiveStream selects requested channel or falls back to first LIVE channel', () => {
  assert.equal(selectActiveStream(SAMPLE_STREAMS, 'ch-live-2')?.id, 'ch-live-2');
  assert.equal(selectActiveStream(SAMPLE_STREAMS, 'missing-id')?.id, 'ch-live-1');
  assert.equal(selectActiveStream(SAMPLE_STREAMS, undefined)?.id, 'ch-live-1');
  assert.equal(selectActiveStream([], 'ch-live-1'), undefined);
});

test('getNextCarouselIndex wraps infinitely forward and backward', () => {
  assert.equal(getNextCarouselIndex(0, 1, 6), 1);
  assert.equal(getNextCarouselIndex(5, 1, 6), 0);
  assert.equal(getNextCarouselIndex(0, -1, 6), 5);
  assert.equal(getNextCarouselIndex(2, -5, 6), 3);
  assert.equal(getNextCarouselIndex(0, 1, 0), 0);
});

test('getVisibleCarouselItems returns wrapped slice matching visibleCount', () => {
  const list = ['AIS', 'KTB', 'TPBS', 'NT', 'PTT', 'CPALL'];
  assert.deepEqual(getVisibleCarouselItems(list, 0, 3), ['AIS', 'KTB', 'TPBS']);
  assert.deepEqual(getVisibleCarouselItems(list, 4, 3), ['PTT', 'CPALL', 'AIS']);
  assert.deepEqual(getVisibleCarouselItems(list, 5, 2), ['CPALL', 'AIS']);
  assert.deepEqual(getVisibleCarouselItems([], 0, 3), []);
});

test('shouldShowCountdownPopup enforces opening deadline and 4-hour dismissal suppression', () => {
  const target = Date.UTC(2027, 0, 18, 10, 0, 0);
  const beforeOpening = Date.UTC(2026, 11, 2, 10, 0, 0);

  assert.equal(COUNTDOWN_POPUP_SUPPRESS_MS, 4 * 60 * 60 * 1000);

  // First visit before opening -> show
  assert.equal(shouldShowCountdownPopup(target, beforeOpening, null), true);

  // Countdown == 0 or past opening -> never show
  assert.equal(shouldShowCountdownPopup(target, target, null), false);
  assert.equal(shouldShowCountdownPopup(target, target + 60_000, null), false);

  // Dismissed within 4 hours -> hide
  const dismissedOneHourAgo = beforeOpening - 60 * 60 * 1000;
  const dismissedJustUnder4h = beforeOpening - (COUNTDOWN_POPUP_SUPPRESS_MS - 1000);
  assert.equal(shouldShowCountdownPopup(target, beforeOpening, dismissedOneHourAgo), false);
  assert.equal(shouldShowCountdownPopup(target, beforeOpening, dismissedJustUnder4h), false);

  // Dismissed >= 4 hours ago while still before opening -> show again
  const dismissedExactly4hAgo = beforeOpening - COUNTDOWN_POPUP_SUPPRESS_MS;
  assert.equal(shouldShowCountdownPopup(target, beforeOpening, dismissedExactly4hAgo), true);

  // Corrupted/NaN stored timestamp -> safely show before opening
  assert.equal(shouldShowCountdownPopup(target, beforeOpening, Number.NaN), true);
});
