import * as React from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { ScrollReveal } from '#/components/shared/scroll-reveal'
import { useLocale } from '#/locales'
import type {
  ContributionDay,
  ContributionLevel,
  GithubContributionsData,
} from '#/services/githubService'

const LEVEL_CLASSES: Record<ContributionLevel, string> = {
  0: 'bg-contrib-0',
  1: 'bg-contrib-1',
  2: 'bg-contrib-2',
  3: 'bg-contrib-3',
  4: 'bg-contrib-4',
}

const EN_TO_MONTH_INDEX: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
}

function formatUtcDate(dateStr: string, months: readonly string[]): string {
  const date = new Date(`${dateStr}T00:00:00Z`)
  const month = months[date.getUTCMonth()] ?? ''
  const day = date.getUTCDate()
  const year = date.getUTCFullYear()
  return `${month} ${day}, ${year}`
}

// Presentational GitHub contribution calendar heatmap
export function GithubContributions({
  data,
}: {
  data: GithubContributionsData
}) {
  const { locale, t } = useLocale()
  const [hoveredDay, setHoveredDay] = React.useState<ContributionDay | null>(
    null,
  )

  const monthByWeek = React.useMemo(() => {
    const map = new Map<number, string>()
    for (const item of data.monthLabels) {
      const idx = EN_TO_MONTH_INDEX[item.label]
      const localized = t.github.months[idx] ?? item.label
      map.set(item.weekIndex, localized)
    }
    return map
  }, [data.monthLabels, t.github.months])

  return (
    <section
      aria-label="GitHub Contributions"
      className="w-full pb-16 lg:pb-24"
    >
      <div className="editorial-container">
        <ScrollReveal y={22}>
          <div className="rounded-lg border border-border bg-card overflow-hidden">
            {/* Header Bar */}
            <div className="px-5 py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2">
                  <span className="size-1.5 bg-red shrink-0" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground font-medium">
                    {t.github.indexLabel}
                  </span>
                </div>
                {data.status === 'ok' ? (
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <p className="font-sans text-sm sm:text-base font-bold text-foreground">
                      {data.totalContributions.toLocaleString(
                        locale === 'id' ? 'id-ID' : 'en-US',
                      )}{' '}
                      {t.github.contributionsSuffix}
                    </p>
                    <span className="font-mono text-xs text-muted-foreground">
                      {data.activeDays} {t.github.activeDaysLabel} &bull;{' '}
                      {data.longestStreak}d {t.github.bestStreakLabel}
                    </span>
                  </div>
                ) : (
                  <p className="font-sans text-sm font-semibold text-foreground">
                    {t.github.activityFallbackTitle} (@{data.username})
                  </p>
                )}
              </div>

              <a
                href={data.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0"
              >
                <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                  <Github className="size-3.5" />
                  <span>@{data.username}</span>
                  <ArrowUpRight className="size-3 text-muted-foreground" />
                </Button>
              </a>
            </div>

            {data.status === 'ok' ? (
              <>
                {/* Contribution Calendar Grid */}
                <div className="p-5 sm:p-6 overflow-x-auto">
                  <div className="w-full min-w-[680px] flex flex-col gap-2">
                    {/* Month Labels Row */}
                    <div className="flex items-center pl-8 gap-1 w-full">
                      {data.weeks.map((_, weekIdx) => {
                        const label = monthByWeek.get(weekIdx)
                        return (
                          <div
                            key={weekIdx}
                            className="flex-1 min-w-0 relative h-4"
                          >
                            {label && (
                              <span className="absolute left-0 top-0 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                                {label}
                              </span>
                            )}
                          </div>
                        )
                      })}
                    </div>

                    {/* Weekday Labels + 7-Row Week Columns */}
                    <div className="flex items-stretch gap-2 w-full">
                      <div className="grid grid-rows-7 gap-1 w-6 shrink-0">
                        {t.github.weekdays.map((label, dayIdx) => (
                          <span
                            key={dayIdx}
                            className="flex items-center font-mono text-[10px] text-muted-foreground select-none"
                          >
                            {label}
                          </span>
                        ))}
                      </div>

                      <div
                        role="grid"
                        aria-label={t.github.indexLabel}
                        className="flex-1 flex gap-1 min-w-0"
                        onMouseLeave={() => setHoveredDay(null)}
                      >
                        {data.weeks.map((week, weekIdx) => (
                          <div
                            key={weekIdx}
                            className="flex-1 min-w-0 grid grid-rows-7 gap-1"
                          >
                            {week.map((day, dayIdx) =>
                              day ? (
                                <div
                                  key={day.date}
                                  role="gridcell"
                                  tabIndex={0}
                                  aria-label={`${day.count} ${day.count === 1 ? t.github.contributionSingular : t.github.contributionPlural} ${t.github.onWord} ${formatUtcDate(day.date, t.github.months)}`}
                                  onMouseEnter={() => setHoveredDay(day)}
                                  onFocus={() => setHoveredDay(day)}
                                  className={`w-full aspect-square rounded-[3px] ${LEVEL_CLASSES[day.level]} transition-transform duration-100 hover:ring-1 hover:ring-foreground/50 focus:outline-none focus:ring-1 focus:ring-foreground/70`}
                                />
                              ) : (
                                <div
                                  key={`empty-${weekIdx}-${dayIdx}`}
                                  className="w-full aspect-square"
                                  aria-hidden="true"
                                />
                              ),
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Readout & Legend */}
                <div className="px-5 py-3 border-t border-border bg-secondary/40 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-muted-foreground">
                    {hoveredDay
                      ? `${hoveredDay.count} ${hoveredDay.count === 1 ? t.github.contributionSingular : t.github.contributionPlural} ${t.github.onWord} ${formatUtcDate(hoveredDay.date, t.github.months)}`
                      : t.github.hoverPrompt}
                  </span>

                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                    <span>{t.github.less}</span>
                    {([0, 1, 2, 3, 4] as const).map((lvl) => (
                      <span
                        key={lvl}
                        className={`size-3 rounded-[3px] ${LEVEL_CLASSES[lvl]}`}
                        aria-hidden="true"
                      />
                    ))}
                    <span>{t.github.more}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-sans text-sm text-muted-foreground">
                  {t.github.unavailableMessage}
                </p>
                <a
                  href={data.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0"
                >
                  <Button variant="default" size="sm" className="gap-1.5">
                    <span>{t.github.viewProfileBtn}</span>
                    <ArrowUpRight className="size-3.5" />
                  </Button>
                </a>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
