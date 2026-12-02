import { useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import type { Locale } from '../types/games';
import { getCopy } from '../data/translations';

interface NavbarProps {
  locale: Locale;
  isDark: boolean;
  onToggleLocale: (next: Locale) => void;
  onToggleTheme: () => void;
  onOpenRegistration: () => void;
}

export function Navbar({
  locale,
  isDark,
  onToggleLocale,
  onToggleTheme,
  onOpenRegistration,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = getCopy(locale);

  const navLinks = [
    { href: '#schedule', label: t.nav.schedule },
    { href: '#livestream', label: t.nav.live },
    { href: '#medals', label: t.nav.medals },
    { href: '#sports', label: t.nav.sports },
    { href: '#venues', label: t.nav.venues },
  ];

  const themeLabel = isDark
    ? locale === 'th'
      ? 'เปลี่ยนเป็นโหมดสว่าง'
      : 'Switch to light mode'
    : locale === 'th'
      ? 'เปลี่ยนเป็นโหมดมืด'
      : 'Switch to dark mode';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#090D16]/85">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-base font-bold tracking-tight text-slate-900 dark:text-white"
        >
          <svg
            viewBox="0 0 32 32"
            className="h-7 w-7 shrink-0"
            aria-hidden="true"
            fill="none"
          >
            <rect width="32" height="32" rx="8" fill="#065F46" />
            <path
              d="M8 22L14 10L19 18L22.5 13L25 22H8Z"
              fill="#F59E0B"
            />
            <circle cx="22.5" cy="9.5" r="2.2" fill="#FFFFFF" />
          </svg>
          <span>{t.brandShort}</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label={locale === 'th' ? 'เมนูนำทางหลัก' : 'Primary navigation'}
          className="hidden items-center gap-5 lg:flex lg:gap-7"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-[#065F46] hover:underline hover:underline-offset-4 dark:text-slate-300 dark:hover:text-[#F59E0B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Toggle, Theme Toggle, Primary CTA & Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Bilingual TH / EN Segmented Toggle */}
          <div
            role="group"
            aria-label={locale === 'th' ? 'เลือกภาษา' : 'Select language'}
            className="inline-flex shrink-0 items-center rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800"
          >
            <button
              type="button"
              onClick={() => onToggleLocale('th')}
              aria-pressed={locale === 'th'}
              className={`inline-flex h-8 items-center gap-1 whitespace-nowrap rounded-md px-2 text-xs font-semibold transition-colors duration-150 sm:px-2.5 ${
                locale === 'th'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Globe className="hidden h-3.5 w-3.5 sm:inline" aria-hidden="true" />
              <span>TH</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleLocale('en')}
              aria-pressed={locale === 'en'}
              className={`inline-flex h-8 items-center whitespace-nowrap rounded-md px-2 text-xs font-semibold transition-colors duration-150 sm:px-2.5 ${
                locale === 'en'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#065F46]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenRegistration}
            className="hidden h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#065F46] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0F766E] lg:inline-flex dark:bg-[#0F766E] dark:hover:bg-[#065F46]"
          >
            {t.nav.register}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? locale === 'th'
                  ? 'ปิดเมนูนำทาง'
                  : 'Close navigation menu'
                : locale === 'th'
                  ? 'เปิดเมนูนำทาง'
                  : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 lg:hidden dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-[#090D16]">
          <nav
            aria-label={locale === 'th' ? 'เมนูนำทางมือถือ' : 'Mobile navigation'}
            className="flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center rounded-lg px-3 text-base font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenRegistration();
              }}
              className="mt-2 flex h-11 w-full items-center justify-center rounded-xl bg-[#065F46] px-4 text-sm font-semibold text-white hover:bg-[#0F766E]"
            >
              {t.nav.register}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
