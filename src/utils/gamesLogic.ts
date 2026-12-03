import type {
  LiveStreamChannel,
  LiveStreamStatus,
  MatchItem,
  MatchStatus,
  MedalStandingRow,
  RegistrationFormInput,
  SportMedalEntry,
  SupportFormInput,
  University,
} from '../types/games';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isStarted: boolean;
}

export function computeCountdown(targetMs: number, nowMs: number): CountdownParts {
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isStarted: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isStarted: false };
}

export interface MatchFilterOptions {
  sportId: string;
  universityCode: string;
  status: 'ALL' | MatchStatus;
  venueId?: string;
}

export function filterMatches(
  matches: MatchItem[],
  options: MatchFilterOptions
): MatchItem[] {
  return matches.filter((match) => {
    if (options.sportId !== 'ALL' && match.sportId !== options.sportId) {
      return false;
    }
    if (
      options.universityCode !== 'ALL' &&
      match.homeCode !== options.universityCode &&
      match.awayCode !== options.universityCode
    ) {
      return false;
    }
    if (options.status !== 'ALL' && match.status !== options.status) {
      return false;
    }
    if (options.venueId && options.venueId !== 'ALL' && match.venueId !== options.venueId) {
      return false;
    }
    return true;
  });
}

export interface MedalFilterOptions {
  sportId: string;
  searchQuery: string;
}

export function computeMedalStandings(
  universities: University[],
  entries: SportMedalEntry[],
  options: MedalFilterOptions
): MedalStandingRow[] {
  const filteredEntries =
    options.sportId === 'ALL'
      ? entries
      : entries.filter((entry) => entry.sportId === options.sportId);

  const totalsByCode = new Map<string, { gold: number; silver: number; bronze: number }>();

  for (const uni of universities) {
    totalsByCode.set(uni.code, { gold: 0, silver: 0, bronze: 0 });
  }

  for (const entry of filteredEntries) {
    const current = totalsByCode.get(entry.universityCode);
    if (current) {
      current.gold += entry.gold;
      current.silver += entry.silver;
      current.bronze += entry.bronze;
    }
  }

  const rankedAll: MedalStandingRow[] = universities
    .map((university) => {
      const counts = totalsByCode.get(university.code) ?? { gold: 0, silver: 0, bronze: 0 };
      return {
        rank: 0,
        university,
        gold: counts.gold,
        silver: counts.silver,
        bronze: counts.bronze,
        total: counts.gold + counts.silver + counts.bronze,
      };
    })
    .sort((a, b) => {
      if (b.gold !== a.gold) return b.gold - a.gold;
      if (b.silver !== a.silver) return b.silver - a.silver;
      if (b.bronze !== a.bronze) return b.bronze - a.bronze;
      return a.university.code.localeCompare(b.university.code);
    })
    .map((row, idx) => ({ ...row, rank: idx + 1 }));

  const q = options.searchQuery.trim().toLowerCase();
  if (!q) {
    return rankedAll;
  }

  return rankedAll.filter(
    (row) =>
      row.university.code.toLowerCase().includes(q) ||
      row.university.name.th.toLowerCase().includes(q) ||
      row.university.name.en.toLowerCase().includes(q) ||
      row.university.province.th.toLowerCase().includes(q) ||
      row.university.province.en.toLowerCase().includes(q)
  );
}

export function getMatchWinnerSide(match: MatchItem): 'home' | 'away' | 'tie' {
  if (match.status === 'UPCOMING') return 'tie';
  if (match.homeScore > match.awayScore) return 'home';
  if (match.awayScore > match.homeScore) return 'away';
  return 'tie';
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegistrationForm(
  input: RegistrationFormInput,
  locale: 'th' | 'en'
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 3) {
    errors.fullName =
      locale === 'th'
        ? 'กรุณากรอกชื่อ-นามสกุลให้ครบถ้วน (อย่างน้อย 3 ตัวอักษร)'
        : 'Please enter a full name (at least 3 characters).';
  }

  if (!input.universityCode) {
    errors.universityCode =
      locale === 'th'
        ? 'กรุณาเลือกมหาวิทยาลัยราชภัฏต้นสังกัด'
        : 'Please select your Rajabhat University.';
  }

  if (!input.sportId) {
    errors.sportId =
      locale === 'th' ? 'กรุณาเลือกชนิดกีฬา' : 'Please select a sport category.';
  }

  if (!input.studentOrStaffId.trim() || input.studentOrStaffId.trim().length < 5) {
    errors.studentOrStaffId =
      locale === 'th'
        ? 'กรุณากรอกรหัสนักศึกษาหรือรหัสเจ้าหน้าที่ (อย่างน้อย 5 หลัก)'
        : 'Please enter a valid student or staff ID (min 5 characters).';
  }

  if (!EMAIL_REGEX.test(input.email.trim())) {
    errors.email =
      locale === 'th'
        ? 'กรุณากรอกอีเมลสถาบันหรืออีเมลที่ถูกต้อง'
        : 'Please enter a valid email address.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateSupportForm(
  input: SupportFormInput,
  locale: 'th' | 'en'
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name =
      locale === 'th' ? 'กรุณาระบุชื่อผู้ติดต่อ' : 'Please enter your name.';
  }

  if (!EMAIL_REGEX.test(input.email.trim())) {
    errors.email =
      locale === 'th' ? 'กรุณาระบุอีเมลที่ถูกต้อง' : 'Please enter a valid email address.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message =
      locale === 'th'
        ? 'กรุณาระบุรายละเอียดอย่างน้อย 10 ตัวอักษร'
        : 'Please provide at least 10 characters of detail.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function filterLiveStreams(
  streams: LiveStreamChannel[],
  statusFilter: 'ALL' | LiveStreamStatus
): LiveStreamChannel[] {
  if (statusFilter === 'ALL') {
    return streams;
  }
  return streams.filter((channel) => channel.status === statusFilter);
}

export function selectActiveStream(
  streams: LiveStreamChannel[],
  activeId: string | null | undefined
): LiveStreamChannel | undefined {
  if (streams.length === 0) return undefined;
  if (activeId) {
    const matched = streams.find((channel) => channel.id === activeId);
    if (matched) return matched;
  }
  return streams.find((channel) => channel.status === 'LIVE') ?? streams[0];
}

export function getNextCarouselIndex(
  currentIndex: number,
  delta: number,
  total: number
): number {
  if (total <= 0) return 0;
  return ((currentIndex + delta) % total + total) % total;
}

export function getVisibleCarouselItems<T>(
  items: T[],
  startIndex: number,
  visibleCount: number
): T[] {
  if (items.length === 0 || visibleCount <= 0) return [];
  const count = Math.min(visibleCount, items.length);
  const normalizedStart = getNextCarouselIndex(startIndex, 0, items.length);
  const result: T[] = [];
  for (let i = 0; i < count; i += 1) {
    result.push(items[(normalizedStart + i) % items.length]);
  }
  return result;
}

export const COUNTDOWN_POPUP_STORAGE_KEY = 'rmu47_opening_countdown_dismissed_at';
export const COUNTDOWN_POPUP_SUPPRESS_MS = 4 * 60 * 60 * 1000;

export function shouldShowCountdownPopup(
  targetMs: number,
  nowMs: number,
  dismissedAtMs: number | null | undefined,
  suppressMs: number = COUNTDOWN_POPUP_SUPPRESS_MS
): boolean {
  // Never show if opening ceremony has reached 0 or already passed
  if (!Number.isFinite(targetMs) || !Number.isFinite(nowMs) || nowMs >= targetMs) {
    return false;
  }

  // Suppress for 4 hours when user opts out of seeing the popup again
  if (
    typeof dismissedAtMs === 'number' &&
    Number.isFinite(dismissedAtMs) &&
    dismissedAtMs > 0 &&
    nowMs - dismissedAtMs >= 0 &&
    nowMs - dismissedAtMs < suppressMs
  ) {
    return false;
  }

  return true;
}
