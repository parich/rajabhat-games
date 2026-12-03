export type Locale = 'th' | 'en';

export type MatchStatus = 'LIVE' | 'UPCOMING' | 'FINISHED';

export type RankTrend = 'up' | 'down' | 'same';

export interface BilingualText {
  th: string;
  en: string;
}

export interface University {
  code: string;
  name: BilingualText;
  shortName: BilingualText;
  province: BilingualText;
  primaryColor: string;
  accentColor: string;
  website: string;
  isHost?: boolean;
  trend: RankTrend;
}

export interface SportCategory {
  id: string;
  name: BilingualText;
  activeEvents: number;
  venueId: string;
  categoryGroup: 'team' | 'racket' | 'individual' | 'combat' | 'digital';
  featuredSummary: BilingualText;
  image?: string;
  imageFit?: 'contain' | 'cover';
}

export interface PeriodScore {
  label: BilingualText;
  home: number;
  away: number;
}

export interface MatchItem {
  id: string;
  sportId: string;
  stage: BilingualText;
  dateLabel: BilingualText;
  time: string;
  venueId: string;
  homeCode: string;
  awayCode: string;
  homeScore: number;
  awayScore: number;
  status: MatchStatus;
  progressLabel: BilingualText;
  lastUpdated: string;
  periods?: PeriodScore[];
  isFeaturedLive?: boolean;
}

export interface SportMedalEntry {
  universityCode: string;
  sportId: string;
  gold: number;
  silver: number;
  bronze: number;
}

export interface MedalStandingRow {
  rank: number;
  university: University;
  gold: number;
  silver: number;
  bronze: number;
  total: number;
}

export interface Venue {
  id: string;
  name: BilingualText;
  zone: BilingualText;
  capacity: number;
  hostedSportIds: string[];
  image?: string;
  mapsUrl: string;
  coordinates: { x: number; y: number };
  address: BilingualText;
}

export interface TimelineMilestone {
  id: string;
  step: number;
  dateRange: BilingualText;
  title: BilingualText;
  description: BilingualText;
  status: 'completed' | 'current' | 'upcoming';
  location: BilingualText;
}

export interface NewsArticle {
  id: string;
  category: 'press' | 'announcement' | 'highlight';
  date: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  body: BilingualText[];
  image?: string;
  featured?: boolean;
  readTimeMinutes: number;
}

export interface MediaItem {
  id: string;
  type: 'photo' | 'highlight' | 'video';
  title: BilingualText;
  caption: BilingualText;
  date: BilingualText;
  duration?: string;
  image?: string;
  aspect: 'wide' | 'square' | 'tall';
  credit: string;
}

export interface RegistrationFormInput {
  fullName: string;
  universityCode: string;
  role: 'athlete' | 'coach' | 'official';
  sportId: string;
  email: string;
  studentOrStaffId: string;
}

export interface RegistrationRecord extends RegistrationFormInput {
  id: string;
  submittedAt: string;
}

export interface SupportFormInput {
  name: string;
  email: string;
  topic: 'schedule' | 'registration' | 'venue' | 'media' | 'medical';
  message: string;
}

export type LiveStreamStatus = 'LIVE' | 'UPCOMING';

export interface LiveStreamChannel {
  id: string;
  channelNumber: string;
  venueId: string;
  matchId?: string;
  sportId: string;
  title: BilingualText;
  subtitle: BilingualText;
  status: LiveStreamStatus;
  viewers: number;
  thumbnail: string;
  streamUrl: string;
  platformLabel: string;
  startTime: string;
}

export interface MascotRoleProfile {
  id: 'ai-jan' | 'nong-thongkwao';
  name: BilingualText;
  roleTitle: BilingualText;
  traits: BilingualText;
  mission: BilingualText;
}

export interface SponsorPartner {
  id: 'ais' | 'ktb' | 'tpbs' | 'nt' | 'ptt' | 'cpall';
  name: BilingualText;
  shortName: string;
  category: BilingualText;
  description: BilingualText;
  website: string;
}
