import { useState } from 'react';
import { ArrowRight, Check, Clock, MapPin } from 'lucide-react';
import type { Locale, NewsArticle, TimelineMilestone } from '../types/games';
import { getCopy } from '../data/translations';
import { SafeImage } from './SafeImage';

interface TimelineAndNewsSectionProps {
  locale: Locale;
  milestones: TimelineMilestone[];
  articles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
}

export function TimelineAndNewsSection({
  locale,
  milestones,
  articles,
  onSelectArticle,
}: TimelineAndNewsSectionProps) {
  const t = getCopy(locale);
  const defaultActive = milestones.find((m) => m.status === 'current')?.id ?? milestones[0]?.id;
  const [activeId, setActiveId] = useState(defaultActive);

  const activeMilestone = milestones.find((m) => m.id === activeId) ?? milestones[0];
  const featuredStory = articles.find((a) => a.featured) ?? articles[0];
  const latestStories = articles.filter((a) => a.id !== featuredStory.id);

  const getCategoryLabel = (cat: NewsArticle['category']) => {
    if (cat === 'press') return t.news.catPress;
    if (cat === 'announcement') return t.news.catAnnouncement;
    return t.news.catHighlight;
  };

  return (
    <>
      {/* SECTION 9: EVENT TIMELINE (ROADMAP) */}
      <section
        id="timeline"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0D1320]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.timeline.heading}
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
              {t.timeline.subheading}
            </p>
          </div>

          {/* Interactive 7-Step Horizontal/Grid Milestone Selector */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
            {milestones.map((m) => {
              const isSelected = m.id === activeMilestone.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveId(m.id)}
                  aria-pressed={isSelected}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#065F46] bg-[#065F46] text-white shadow-sm dark:border-[#F59E0B] dark:bg-[#0F766E]'
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-800 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-[#111827] dark:text-slate-200 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-bold tabular-nums ${
                        isSelected
                          ? 'text-[#FDE68A]'
                          : m.status === 'current'
                            ? 'text-[#065F46] dark:text-[#F59E0B]'
                            : 'text-slate-400'
                      }`}
                    >
                      0{m.step}
                    </span>
                    {m.status === 'completed' && (
                      <Check
                        className={`h-4 w-4 ${isSelected ? 'text-[#FDE68A]' : 'text-[#065F46] dark:text-[#34D399]'}`}
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="mt-3">
                    <p
                      className={`text-[11px] font-medium ${
                        isSelected ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {m.dateRange[locale]}
                    </p>
                    <p className="mt-1 text-xs font-semibold leading-snug">{m.title[locale]}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Milestone Detail Surface */}
          {activeMilestone && (
            <div className="mt-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#111827]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="font-mono font-semibold text-[#065F46] dark:text-[#F59E0B]">
                  {t.timeline.stepPrefix} {activeMilestone.step} / 7
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeMilestone.dateRange[locale]}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {activeMilestone.status === 'completed'
                    ? t.timeline.statusCompleted
                    : activeMilestone.status === 'current'
                      ? t.timeline.statusCurrent
                      : t.timeline.statusUpcoming}
                </span>
              </div>

              <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                {activeMilestone.title[locale]}
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activeMilestone.description[locale]}
              </p>

              <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-[#065F46] dark:text-[#F59E0B]" aria-hidden="true" />
                <span>{activeMilestone.location[locale]}</span>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 10: NEWS AND ANNOUNCEMENTS */}
      <section
        id="news"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#F8FAFC] py-16 dark:border-slate-800/80 dark:bg-[#090D16]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.news.heading}
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
              {t.news.subheading}
            </p>
          </div>

          {/* Editorial Magazine Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Featured Hero Story */}
            <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-7 dark:border-slate-800 dark:bg-[#111827]">
              <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                <SafeImage
                  src={featuredStory.image}
                  alt={featuredStory.title[locale]}
                  className="h-full w-full object-cover"
                  fallbackTitle={featuredStory.title[locale]}
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#065F46] dark:text-[#34D399]">
                      {getCategoryLabel(featuredStory.category)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredStory.date[locale]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {featuredStory.readTimeMinutes} {t.news.minRead}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900 sm:text-2xl dark:text-white">
                    {featuredStory.title[locale]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {featuredStory.summary[locale]}
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(featuredStory)}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#065F46] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E] dark:bg-[#0F766E] dark:hover:bg-[#065F46]"
                  >
                    <span>{t.news.readMore}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            {/* Latest 4 Editorial Stories */}
            <div className="flex flex-col divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white lg:col-span-5 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#111827]">
              {latestStories.map((story) => (
                <article key={story.id} className="flex gap-4 p-4 transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900">
                    <SafeImage
                      src={story.image}
                      alt={story.title[locale]}
                      className="h-full w-full object-cover"
                      fallbackTitle={story.title[locale]}
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-[#0F766E] dark:text-[#F59E0B]">
                          {getCategoryLabel(story.category)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{story.date[locale]}</span>
                      </div>
                      <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-slate-900 dark:text-white">
                        {story.title[locale]}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectArticle(story)}
                      className="mt-2 inline-flex items-center gap-1 self-start text-xs font-semibold text-[#065F46] hover:underline dark:text-[#34D399]"
                    >
                      <span>{t.news.readMore}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
