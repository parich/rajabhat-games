import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Play,
  QrCode,
  ShieldAlert,
  ZoomIn,
} from 'lucide-react';
import type { Locale, MediaItem, SupportFormInput, University, Venue } from '../types/games';
import { SPONSOR_TIERS } from '../data/gamesData';
import { getCopy } from '../data/translations';
import { validateSupportForm } from '../utils/gamesLogic';
import { SafeImage } from './SafeImage';
import { UniversityCrest } from './UniversityCrest';

interface MediaSponsorsContactSectionProps {
  locale: Locale;
  mediaItems: MediaItem[];
  universities: University[];
  venues: Venue[];
  onSelectMedia: (item: MediaItem) => void;
  onOpenLineQr: () => void;
  onSelectVenueSchedule: (venueId: string) => void;
}

export function MediaSponsorsContactSection({
  locale,
  mediaItems,
  universities,
  venues,
  onSelectMedia,
  onOpenLineQr,
  onSelectVenueSchedule,
}: MediaSponsorsContactSectionProps) {
  const t = getCopy(locale);
  const [mediaTab, setMediaTab] = useState<'all' | 'photo' | 'highlight' | 'video'>('all');
  const [activeMapVenueId, setActiveMapVenueId] = useState<string>(venues[0]?.id ?? 'rmu-stadium');

  // Support Inquiry Form State
  const [form, setForm] = useState<SupportFormInput>({
    name: '',
    email: '',
    topic: 'schedule',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const filteredMedia =
    mediaTab === 'all' ? mediaItems : mediaItems.filter((item) => item.type === mediaTab);

  const activeMapVenue = venues.find((v) => v.id === activeMapVenueId) ?? venues[0];
  const hostUni = universities.find((u) => u.isHost) ?? universities[0];

  const handleSupportSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateSupportForm(form, locale);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm({ name: '', email: '', topic: 'schedule', message: '' });
  };

  const mediaTabs: { id: 'all' | 'photo' | 'highlight' | 'video'; label: string }[] = [
    { id: 'all', label: t.media.tabAll },
    { id: 'photo', label: t.media.tabPhotos },
    { id: 'highlight', label: t.media.tabHighlights },
    { id: 'video', label: t.media.tabVideos },
  ];

  return (
    <>
      {/* SECTION 11: PHOTO & VIDEO GALLERY (MEDIA CENTER) */}
      <section
        id="media"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0D1320]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {t.media.heading}
              </h2>
              <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
                {t.media.subheading}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={locale === 'th' ? 'กรองคลังภาพและวิดีโอ' : 'Filter media gallery'}
              className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl bg-slate-100 p-1 md:self-auto dark:bg-slate-800"
            >
              {mediaTabs.map((tab) => {
                const active = mediaTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMediaTab(tab.id)}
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
          </div>

          {/* Responsive Masonry-Inspired Editorial Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMedia.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectMedia(item)}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] text-left transition-all duration-150 hover:border-[#065F46]/50 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#F59E0B]/50 ${
                  item.aspect === 'wide' ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-slate-100 dark:bg-slate-900 ${
                    item.aspect === 'wide' ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.title[locale]}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackTitle={item.title[locale]}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

                  <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950/65 text-white backdrop-blur-xs">
                    {item.type === 'video' ? (
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    ) : (
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <div className="flex items-center gap-2 text-xs text-slate-200">
                      <span className="font-semibold uppercase tracking-wide text-[#FDE68A]">
                        {item.type === 'video'
                          ? t.media.tabVideos
                          : item.type === 'highlight'
                            ? t.media.tabHighlights
                            : t.media.tabPhotos}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.date[locale]}</span>
                      {item.duration && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{item.duration}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-base font-bold leading-snug text-white">
                      {item.title[locale]}
                    </h3>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: SPONSORS & PARTNERS */}
      <section
        id="partners"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#F8FAFC] py-16 dark:border-slate-800/80 dark:bg-[#090D16]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.sponsors.heading}
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
              {t.sponsors.subheading}
            </p>
          </div>

          <div className="mt-10 space-y-10">
            {/* Tier 1: Host University */}
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                {t.sponsors.tierHost}
              </h3>
              <div className="mt-3 flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
                <UniversityCrest university={hostUni} size="lg" />
                <div>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">
                    {hostUni.name[locale]}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {locale === 'th'
                      ? 'Rajabhat Maha Sarakham University (RMU) · เจ้าภาพหลักการแข่งขันครั้งที่ 47 ประจำปี 2570'
                      : 'Official Host University · 47th Northeastern Region Student Games 2027'}
                  </p>
                </div>
              </div>
            </div>

            {/* Tier 2: 11 Northeastern Rajabhat Universities */}
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                {t.sponsors.tierUniversities}
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {universities.map((uni) => (
                  <div
                    key={uni.code}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-[#111827]"
                  >
                    <UniversityCrest university={uni} size="sm" />
                    <div className="min-w-0">
                      <p className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                        {uni.code}
                      </p>
                      <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {uni.province[locale]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tiers 3–5: Government, Official Sponsors, Media Partners */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
                <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                  {t.sponsors.tierGov}
                </h3>
                <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                  {SPONSOR_TIERS.government.map((org) => (
                    <li key={org.code} className="flex items-center justify-between gap-3 py-3 text-sm">
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {org[locale]}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        {org.code}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
                <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                  {t.sponsors.tierSponsors}
                </h3>
                <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                  {SPONSOR_TIERS.officialSponsors.map((org) => (
                    <li key={org.code} className="flex items-center justify-between gap-3 py-3 text-sm">
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {org[locale]}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#065F46] dark:text-[#F59E0B]">
                        {org.code}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
                <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                  {t.sponsors.tierMedia}
                </h3>
                <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                  {SPONSOR_TIERS.mediaPartners.map((org) => (
                    <li key={org.code} className="flex items-center justify-between gap-3 py-3 text-sm">
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {org[locale]}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        {org.code}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: CONTACT & SUPPORT CENTER */}
      <section
        id="contact"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0D1320]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.contact.heading}
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
              {t.contact.subheading}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Column: HQ Info + Interactive RMU Campus Map */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#111827]">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B45309] dark:text-[#F59E0B]">
                  <HeartHandshake className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.contact.welcomeNote}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                  {t.contact.hqTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {t.contact.hqAddress}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-5 sm:grid-cols-2 dark:border-slate-800">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.contact.phoneLabel}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-2 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
                      <Phone className="h-4 w-4 text-[#065F46] dark:text-[#34D399]" aria-hidden="true" />
                      <span>043-722-118 (Ext. 4700)</span>
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.contact.emergencyLabel}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-2 font-mono text-sm font-bold text-[#DC2626] tabular-nums dark:text-[#F87171]">
                      <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                      <span>043-722-911 / 1669</span>
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.contact.emailLabel}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                      <Mail className="h-4 w-4 text-[#065F46] dark:text-[#34D399]" aria-hidden="true" />
                      <span>games47@rmu.ac.th</span>
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.contact.hoursLabel}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                      <Clock className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                      <span>{t.contact.hoursValue}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={onOpenLineQr}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#065F46] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E]"
                  >
                    <QrCode className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contact.lineQrBtn}</span>
                  </button>

                  <a
                    href="https://maps.google.com/?q=Rajabhat+Maha+Sarakham+University"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <MapPin className="h-4 w-4 text-[#065F46] dark:text-[#F59E0B]" aria-hidden="true" />
                    <span>{t.contact.openGoogleMaps}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Interactive RMU Campus Venue Map */}
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#111827]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {t.contact.campusMapTitle}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t.contact.campusMapHint}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    16.1972° N, 103.2711° E
                  </span>
                </div>

                {/* Stylized Architectural Campus Map with Interactive Venue Pins */}
                <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200 bg-[#EEF5F2] dark:border-slate-700 dark:bg-[#0A1419]">
                  <svg
                    viewBox="0 0 100 60"
                    className="h-full w-full"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                  >
                    {/* Campus roads & Nakhon Sawan Highway */}
                    <path
                      d="M0 48 L100 45"
                      stroke="currentColor"
                      className="text-slate-300 dark:text-slate-700"
                      strokeWidth="2.4"
                    />
                    <path
                      d="M42 0 L46 60"
                      stroke="currentColor"
                      className="text-slate-300 dark:text-slate-700"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M22 18 C40 16, 60 22, 82 18"
                      fill="none"
                      stroke="currentColor"
                      className="text-[#065F46]/25 dark:text-[#34D399]/25"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                    {/* Green quad & lake accents */}
                    <rect
                      x="38"
                      y="18"
                      width="16"
                      height="14"
                      rx="3"
                      className="fill-[#065F46]/15 dark:fill-[#0F766E]/25"
                    />
                    <ellipse
                      cx="74"
                      cy="21"
                      rx="9"
                      ry="5"
                      className="fill-sky-500/20 dark:fill-sky-400/20"
                    />
                  </svg>

                  {venues.map((venue, index) => {
                    const isSelected = venue.id === activeMapVenue.id;
                    return (
                      <button
                        key={venue.id}
                        type="button"
                        onClick={() => setActiveMapVenueId(venue.id)}
                        aria-label={venue.name[locale]}
                        style={{
                          left: `${venue.coordinates.x}%`,
                          top: `${venue.coordinates.y}%`,
                        }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold shadow-sm transition-transform duration-150 ${
                          isSelected
                            ? 'scale-110 bg-[#065F46] text-white ring-4 ring-[#F59E0B]/40 dark:bg-[#F59E0B] dark:text-slate-950'
                            : 'bg-white text-slate-900 ring-1 ring-slate-300 hover:scale-105 dark:bg-slate-800 dark:text-white dark:ring-slate-600'
                        }`}
                      >
                        {index + 1}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Map Venue Bar */}
                {activeMapVenue && (
                  <div className="mt-4 flex flex-col justify-between gap-3 border-t border-slate-200/80 pt-4 sm:flex-row sm:items-center dark:border-slate-800">
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {activeMapVenue.name[locale]}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {activeMapVenue.zone[locale]} · {activeMapVenue.capacity.toLocaleString()}{' '}
                        {t.venues.capacityUnit}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectVenueSchedule(activeMapVenue.id)}
                        className="inline-flex h-9 items-center rounded-lg bg-[#065F46] px-3 text-xs font-semibold text-white hover:bg-[#0F766E]"
                      >
                        {t.venues.venueSchedule}
                      </button>
                      <a
                        href={activeMapVenue.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <span>Maps</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Validated Support Inquiry Form */}
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 lg:col-span-5 dark:border-slate-800 dark:bg-[#111827]">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {t.contact.formTitle}
              </h3>

              {submitted && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{t.contact.formSuccess}</span>
                </div>
              )}

              <form onSubmit={handleSupportSubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="support-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {t.contact.formName}
                  </label>
                  <input
                    id="support-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="support-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {t.contact.formEmail}
                  </label>
                  <input
                    id="support-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="support-topic"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {t.contact.formTopic}
                  </label>
                  <select
                    id="support-topic"
                    value={form.topic}
                    onChange={(e) =>
                      setForm({ ...form, topic: e.target.value as SupportFormInput['topic'] })
                    }
                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    <option value="schedule">{t.contact.topics.schedule}</option>
                    <option value="registration">{t.contact.topics.registration}</option>
                    <option value="venue">{t.contact.topics.venue}</option>
                    <option value="media">{t.contact.topics.media}</option>
                    <option value="medical">{t.contact.topics.medical}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="support-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {t.contact.formMessage}
                  </label>
                  <textarea
                    id="support-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#065F46] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E] dark:bg-[#0F766E] dark:hover:bg-[#065F46]"
                >
                  {t.contact.formSubmit}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
