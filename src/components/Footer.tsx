import type { Locale } from '../types/games';
import { getCopy } from '../data/translations';

interface FooterProps {
  locale: Locale;
  onOpenRegistration: () => void;
  onOpenBlueprint: () => void;
  onOpenLineQr: () => void;
}

export function Footer({
  locale,
  onOpenRegistration,
  onOpenBlueprint,
  onOpenLineQr,
}: FooterProps) {
  const t = getCopy(locale);

  return (
    <footer className="bg-[#0F172A] text-slate-300 dark:bg-[#05080F]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & RMU Host Statement */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
              <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true" fill="none">
                <rect width="32" height="32" rx="8" fill="#065F46" />
                <path d="M8 22L14 10L19 18L22.5 13L25 22H8Z" fill="#F59E0B" />
                <circle cx="22.5" cy="9.5" r="2.2" fill="#FFFFFF" />
              </svg>
              <span>{t.brandShort}</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              {t.footer.hostStatement}
            </p>
            <p className="mt-3 text-xs font-medium text-[#F59E0B]">
              Isan Spirit, Beyond Boundaries · Friendship Beyond Victory
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#schedule" className="transition-colors hover:text-white">
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a href="#livestream" className="transition-colors hover:text-white">
                  {t.nav.live}
                </a>
              </li>
              <li>
                <a href="#medals" className="transition-colors hover:text-white">
                  {t.nav.medals}
                </a>
              </li>
              <li>
                <a href="#venues" className="transition-colors hover:text-white">
                  {t.nav.venues}
                </a>
              </li>
            </ul>
          </div>

          {/* Competition Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              {t.footer.competitionLinks}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#sports" className="transition-colors hover:text-white">
                  {t.nav.sports}
                </a>
              </li>
              <li>
                <a href="#timeline" className="transition-colors hover:text-white">
                  {locale === 'th' ? 'กำหนดการ 2570' : '2027 Roadmap'}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenRegistration}
                  className="text-left transition-colors hover:text-white"
                >
                  {t.nav.register}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBlueprint}
                  className="text-left transition-colors hover:text-white"
                >
                  {locale === 'th' ? 'ระเบียบและคู่มือ' : 'Rulebooks & Docs'}
                </button>
              </li>
            </ul>
          </div>

          {/* Official Channels */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              {t.footer.channels}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li>Facebook · RMU 47th Games Official</li>
              <li>
                <button
                  type="button"
                  onClick={onOpenLineQr}
                  className="text-left text-[#34D399] underline-offset-4 hover:underline"
                >
                  LINE Official · @rmugames47
                </button>
              </li>
              <li>Email · games47@rmu.ac.th</li>
              <li>Tel · 043-722-118</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenBlueprint}
              className="transition-colors hover:text-slate-300"
            >
              {t.footer.privacy}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onOpenBlueprint}
              className="transition-colors hover:text-slate-300"
            >
              {t.footer.accessibility}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
