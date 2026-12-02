import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Dumbbell,
  HeartHandshake,
  MapPin,
  Newspaper,
  Radio,
  Trophy,
  UserPlus,
} from 'lucide-react';
import type { Locale } from '../types/games';
import { getCopy } from '../data/translations';

interface QuickAccessHubProps {
  locale: Locale;
  onOpenRegistration: () => void;
  onOpenBlueprint: () => void;
}

export function QuickAccessHub({
  locale,
  onOpenRegistration,
  onOpenBlueprint,
}: QuickAccessHubProps) {
  const t = getCopy(locale);

  const items = [
    {
      key: 'schedule',
      icon: CalendarDays,
      title: t.hub.cards.schedule.title,
      desc: t.hub.cards.schedule.desc,
      href: '#schedule',
      span: 'md:col-span-2',
      accent: 'text-[#065F46] dark:text-[#34D399]',
    },
    {
      key: 'live',
      icon: Radio,
      title: t.hub.cards.live.title,
      desc: t.hub.cards.live.desc,
      href: '#livestream',
      span: 'md:col-span-2',
      accent: 'text-[#DC2626] dark:text-[#F87171]',
    },
    {
      key: 'medals',
      icon: Trophy,
      title: t.hub.cards.medals.title,
      desc: t.hub.cards.medals.desc,
      href: '#medals',
      span: 'md:col-span-2',
      accent: 'text-[#D97706] dark:text-[#F59E0B]',
    },
    {
      key: 'sports',
      icon: Dumbbell,
      title: t.hub.cards.sports.title,
      desc: t.hub.cards.sports.desc,
      href: '#sports',
      span: 'md:col-span-1',
      accent: 'text-[#0F766E] dark:text-[#2DD4BF]',
    },
    {
      key: 'venues',
      icon: MapPin,
      title: t.hub.cards.venues.title,
      desc: t.hub.cards.venues.desc,
      href: '#venues',
      span: 'md:col-span-1',
      accent: 'text-[#065F46] dark:text-[#34D399]',
    },
    {
      key: 'registration',
      icon: UserPlus,
      title: t.hub.cards.registration.title,
      desc: t.hub.cards.registration.desc,
      onClick: onOpenRegistration,
      span: 'md:col-span-2',
      accent: 'text-[#065F46] dark:text-[#34D399]',
    },
    {
      key: 'documents',
      icon: BookOpen,
      title: t.hub.cards.documents.title,
      desc: t.hub.cards.documents.desc,
      onClick: onOpenBlueprint,
      span: 'md:col-span-1',
      accent: 'text-[#0F766E] dark:text-[#F59E0B]',
    },
    {
      key: 'news',
      icon: Newspaper,
      title: t.hub.cards.news.title,
      desc: t.hub.cards.news.desc,
      href: '#news',
      span: 'md:col-span-1',
      accent: 'text-slate-700 dark:text-slate-300',
    },
  ];

  return (
    <section
      id="hub"
      className="border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0D1320]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B45309] dark:text-[#F59E0B]">
            <HeartHandshake className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.hub.hostNote}</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {t.hub.heading}
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
            {t.hub.subheading}
          </p>
        </div>

        {/* Asymmetric 4-Column Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;
            const sharedClasses = `group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 text-left transition-all duration-150 hover:border-[#065F46]/50 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#F59E0B]/50 dark:hover:bg-[#151F32] ${item.span}`;

            const innerContent = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <Icon className={`h-6 w-6 shrink-0 ${item.accent}`} aria-hidden="true" />
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#065F46] dark:group-hover:text-[#F59E0B]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </>
            );

            if (item.onClick) {
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.onClick}
                  className={sharedClasses}
                >
                  {innerContent}
                </button>
              );
            }

            return (
              <a key={item.key} href={item.href} className={sharedClasses}>
                {innerContent}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
