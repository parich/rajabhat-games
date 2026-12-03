import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Calendar, Flame, HeartHandshake, MapPin, X } from 'lucide-react';
import type { Locale } from '../types/games';
import { GENERATED_ASSETS, MASCOT_ROLES, OPENING_CEREMONY_ISO } from '../data/gamesData';
import {
  COUNTDOWN_POPUP_STORAGE_KEY,
  computeCountdown,
  shouldShowCountdownPopup,
} from '../utils/gamesLogic';
import { SafeImage } from './SafeImage';

interface OpeningCountdownPopupProps {
  locale: Locale;
}

function readDismissedTimestamp(): number | null {
  try {
    const raw = window.localStorage.getItem(COUNTDOWN_POPUP_STORAGE_KEY);
    if (!raw) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function saveDismissedTimestamp(timestampMs: number): void {
  try {
    window.localStorage.setItem(COUNTDOWN_POPUP_STORAGE_KEY, String(timestampMs));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function OpeningCountdownPopup({ locale }: OpeningCountdownPopupProps) {
  const targetMs = new Date(OPENING_CEREMONY_ISO).getTime();

  const [isOpen, setIsOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return shouldShowCountdownPopup(targetMs, Date.now(), readDismissedTimestamp());
  });
  const [isClosing, setIsClosing] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [countdown, setCountdown] = useState(() => computeCountdown(targetMs, Date.now()));

  const dismissPopup = useCallback(
    (scrollToSchedule?: boolean) => {
      if (dontShowAgain) {
        saveDismissedTimestamp(Date.now());
      }
      setIsClosing(true);

      window.setTimeout(() => {
        setIsOpen(false);
        setIsClosing(false);
        if (scrollToSchedule) {
          document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 220);
    },
    [dontShowAgain]
  );

  // Real-time 1-second tick & automatic hide when countdown reaches 0
  useEffect(() => {
    if (!isOpen) return;

    const tick = () => {
      const now = Date.now();
      const next = computeCountdown(targetMs, now);
      setCountdown(next);
      if (next.isStarted) {
        setIsOpen(false);
      }
    };

    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, targetMs]);

  // Lock background scrolling and allow Escape dismissal while open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dismissPopup(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, dismissPopup]);

  if (!isOpen || countdown.isStarted) {
    return null;
  }

  const units = [
    {
      value: String(countdown.days).padStart(2, '0'),
      label: locale === 'th' ? 'วัน' : 'Days',
    },
    {
      value: String(countdown.hours).padStart(2, '0'),
      label: locale === 'th' ? 'ชั่วโมง' : 'Hours',
    },
    {
      value: String(countdown.minutes).padStart(2, '0'),
      label: locale === 'th' ? 'นาที' : 'Minutes',
    },
    {
      value: String(countdown.seconds).padStart(2, '0'),
      label: locale === 'th' ? 'วินาที' : 'Seconds',
    },
  ];

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 transition-opacity duration-200 ${
        isClosing ? 'opacity-0' : 'animate-fluent-backdrop'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-countdown-title"
      aria-describedby="opening-countdown-subtitle"
    >
      {/* Frosted Olympic / Fluent Glass Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/55 backdrop-blur-md"
        aria-hidden="true"
        onClick={() => dismissPopup(false)}
      />

      {/* Fluent Acrylic Glass Card */}
      <div
        className={`relative z-10 flex max-h-[calc(100dvh-2rem)] w-full min-w-0 max-w-[960px] flex-col overflow-hidden rounded-[28px] border border-white/70 bg-white/92 shadow-[0_28px_80px_-20px_rgba(2,6,23,0.45)] backdrop-blur-2xl transition-all duration-200 sm:max-h-[calc(100dvh-3rem)] dark:border-slate-700/70 dark:bg-[#0B1220]/90 ${
          isClosing ? 'scale-95 opacity-0' : 'animate-fluent-dialog'
        }`}
      >
        {/* Top Olympic / RMU Identity Accent Bar */}
        <div
          className="h-1.5 w-full shrink-0 bg-gradient-to-r from-[#065F46] via-[#0F766E] to-[#F59E0B]"
          aria-hidden="true"
        />

        {/* Keep decorative overflow outside the scrollable content. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#0F766E]/10 blur-3xl dark:bg-[#0F766E]/20" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#F59E0B]/10 blur-3xl dark:bg-[#F59E0B]/15" />
        </div>

        <div className="relative shrink-0 p-4 sm:p-6">
          {/* Header Row: Official Event Logo + Close Button */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#065F46] text-white shadow-sm ring-1 ring-white/25">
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
              <div className="min-w-0 [overflow-wrap:anywhere]">
                <p className="font-mono text-[11px] font-bold tracking-wider text-[#065F46] uppercase dark:text-[#34D399]">
                  RMU GAMES 47 · MAHA SARAKHAM 2027
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                  {locale === 'th'
                    ? 'กีฬานักศึกษามหาวิทยาลัยราชภัฏภาคตะวันออกเฉียงเหนือ ครั้งที่ 47'
                    : '47th Northeastern Rajabhat University Student Games'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => dismissPopup(false)}
              aria-label={locale === 'th' ? 'ปิดหน้าต่างนับถอยหลัง' : 'Close countdown popup'}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white/70 text-slate-600 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* One vertical scroll region; the header and close button stay visible. */}
        <div className="opening-countdown-scroll relative min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain px-4 pb-4 sm:px-6 sm:pb-6">
          {/* Main Content Split: Mascots Visual + Opening Countdown */}
          <div className="grid min-w-0 grid-cols-1 items-center gap-4 sm:gap-6 md:grid-cols-12">
            {/* Mascot Showcase: อ้ายจาน & น้องทองกวาว */}
            <div className="order-2 min-w-0 md:order-1 md:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 shadow-xs dark:border-slate-700/70 dark:bg-slate-900/90">
                <div className="flex items-center justify-center bg-white px-4 py-2 sm:py-3">
                  <SafeImage
                    src={GENERATED_ASSETS.mascot}
                    alt={
                      locale === 'th'
                        ? 'มาสคอตทางการ อ้ายจาน และ น้องทองกวาว ต้อนรับสู่พิธีเปิดการแข่งขัน ครั้งที่ 47'
                        : 'Official mascots Ai Jan and Nong Thongkwao welcoming guests to the 47th Opening Ceremony'
                    }
                    eager
                    className="h-24 w-full min-w-0 object-contain sm:h-36 md:h-52"
                    fallbackTitle="อ้ายจาน & น้องทองกวาว"
                    fallbackSubtitle="RMU 2027"
                  />
                </div>
                <div className="grid grid-cols-2 divide-x divide-slate-200/80 border-t border-slate-200/80 bg-slate-50/90 px-3 py-2.5 text-center dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/95">
                  <div className="pr-2">
                    <p className="inline-flex items-center justify-center gap-1 text-xs font-bold text-[#065F46] dark:text-[#34D399]">
                      <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{MASCOT_ROLES.aiJan.name[locale]}</span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                      {locale === 'th' ? 'พลัง · นักกีฬา' : 'Energy · Athlete'}
                    </p>
                  </div>
                  <div className="pl-2">
                    <p className="inline-flex items-center justify-center gap-1 text-xs font-bold text-[#B45309] dark:text-[#F59E0B]">
                      <HeartHandshake className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{MASCOT_ROLES.nongThongkwao.name[locale]}</span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                      {locale === 'th' ? 'มิตรภาพ · ต้อนรับ' : 'Warmth · Welcome'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Countdown Column */}
            <div className="order-1 min-w-0 [overflow-wrap:anywhere] md:order-2 md:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#B45309] uppercase dark:text-[#F59E0B]">
                {locale === 'th' ? 'พิธีเปิดการแข่งขันอย่างเป็นทางการ' : 'Official Opening Ceremony'}
              </p>

              <h2
                id="opening-countdown-title"
                className="mt-1.5 text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-[1.75rem] dark:text-white"
              >
                {locale === 'th'
                  ? 'นับถอยหลังสู่พิธีเปิดการแข่งขัน'
                  : 'Countdown to the Opening Ceremony'}
              </h2>

              <p
                id="opening-countdown-subtitle"
                className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
              >
                {locale === 'th'
                  ? 'ร่วมต้อนรับทัพนักศึกษาทั้ง 11 มหาวิทยาลัยราชภัฏภาคอีสาน สู่การจุดคบเพลิงแห่งมิตรภาพ ณ จังหวัดมหาสารคาม'
                  : 'Join 11 Northeastern Rajabhat University delegations for the lighting of the 47th Games cauldron in Maha Sarakham.'}
              </p>

              {/* Ceremony Date & Stadium Metadata */}
              <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-[#065F46] dark:text-[#34D399]" aria-hidden="true" />
                  <span>{locale === 'th' ? '18 มกราคม 2570 · 17:00 น.' : '18 Jan 2027 · 17:00 ICT'}</span>
                </span>
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#065F46] dark:text-[#34D399]" aria-hidden="true" />
                  <span>{locale === 'th' ? 'สนามกีฬากลาง มรภ.มหาสารคาม' : 'RMU Central Stadium'}</span>
                </span>
              </div>

              {/* Real-Time Fluent Glass Countdown Tiles */}
              <div
                className="mt-4 grid grid-cols-4 gap-2 sm:mt-5 sm:gap-3"
                aria-label={
                  locale === 'th'
                    ? 'เวลาที่เหลือก่อนพิธีเปิดการแข่งขัน'
                    : 'Time remaining until the Opening Ceremony'
                }
              >
                {units.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex min-w-0 flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white/80 px-1 py-2.5 shadow-2xs backdrop-blur-md sm:px-2 sm:py-3.5 dark:border-slate-700/70 dark:bg-slate-900/75"
                  >
                    <span className="font-mono text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl dark:text-white">
                      {unit.value}
                    </span>
                    <span className="mt-0.5 text-[11px] font-semibold text-slate-500 sm:mt-1 sm:text-xs dark:text-slate-400">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex flex-col gap-2 sm:mt-5 sm:flex-row sm:items-center sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => dismissPopup(false)}
                  className="inline-flex min-h-11 w-full min-w-0 items-center justify-center gap-2 rounded-xl bg-[#065F46] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#0F766E] sm:flex-1 dark:bg-[#0F766E] dark:hover:bg-[#065F46]"
                >
                  <span>{locale === 'th' ? 'เข้าสู่เว็บไซต์' : 'Enter Website'}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => dismissPopup(true)}
                  className="inline-flex min-h-11 w-full min-w-0 items-center justify-center gap-2 rounded-xl border border-slate-300/90 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-[#065F46] hover:bg-white hover:text-[#065F46] sm:flex-1 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-[#F59E0B] dark:hover:text-[#F59E0B]"
                >
                  <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{locale === 'th' ? 'ดูกำหนดการ' : 'View Schedule'}</span>
                </button>
              </div>

              {/* Don't Show Again (4 Hours) Opt-Out Checkbox */}
              <div className="mt-3.5 flex items-center justify-center sm:justify-start">
                <label
                  htmlFor="countdown-dont-show-again"
                  className="inline-flex cursor-pointer items-center gap-2.5 select-none text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  <input
                    id="countdown-dont-show-again"
                    type="checkbox"
                    checked={dontShowAgain}
                    onChange={(event) => setDontShowAgain(event.target.checked)}
                    className="h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 accent-[#065F46] focus:ring-2 focus:ring-[#0F766E]/40 dark:border-slate-600 dark:accent-[#F59E0B]"
                  />
                  <span>
                    {locale === 'th'
                      ? 'ไม่ต้องแสดงอีก (4 ชั่วโมง)'
                      : "Don't show again (4 hours)"}
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
