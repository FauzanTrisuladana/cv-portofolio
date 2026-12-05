import { Link } from '@tanstack/react-router'
import { portfolioData } from '#/data/portfolio-data'
import type { ExperienceItem } from '#/data/portfolio-data'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { ArrowUpRight, Briefcase } from 'lucide-react'

export type ExperienceTab = 'leadership' | 'creative' | 'all'

interface ExperienceTabOption {
  id: ExperienceTab
  label: string
  count: string
}

const EXPERIENCE_TABS: ExperienceTabOption[] = [
  {
    id: 'leadership',
    label: 'Engineering, Academic & Organizational Leadership',
    count: String(
      portfolioData.experiences.filter((e) => e.tabGroup === 'leadership')
        .length,
    ).padStart(2, '0'),
  },
  {
    id: 'creative',
    label: 'Creative Media, Music & Early Leadership',
    count: String(
      portfolioData.experiences.filter((e) => e.tabGroup === 'creative').length,
    ).padStart(2, '0'),
  },
  {
    id: 'all',
    label: 'Complete Archive',
    count: String(portfolioData.experiences.length).padStart(2, '0'),
  },
]

interface ExperienceSectionProps {
  activeTab: ExperienceTab
  onTabChange: (tab: ExperienceTab) => void
}

// Asymmetrical sticky split: 30% sticky header + tabs / 70% hairline index rows
export function ExperienceSection({
  activeTab,
  onTabChange,
}: ExperienceSectionProps) {
  const filteredExperiences =
    activeTab === 'all'
      ? portfolioData.experiences
      : portfolioData.experiences.filter((exp) => exp.tabGroup === activeTab)

  return (
    <section
      id="experience"
      className="w-full py-16 lg:py-24 border-t border-border"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Column (4 cols / ~33%) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2">
                <span className="size-1.5 bg-red shrink-0" />
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-red font-medium">
                  02 / EXPERIENCE &amp; LEADERSHIP
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-sans tracking-[-0.02em] text-foreground leading-[1.15]">
                Engineering &amp; Organizational Track Record
              </h2>
              <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                Technical project management, student government oversight,
                multimedia broadcast coordination, and ensemble leadership.
              </p>
            </div>

            {/* Filter Tabs */}
            <div
              role="tablist"
              aria-label="Experience categories"
              className="border-y border-border divide-y divide-border"
            >
              {EXPERIENCE_TABS.map((tab) => {
                const isActive = activeTab === tab.id
                return (
                  <Button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    variant="ghost"
                    onClick={() => onTabChange(tab.id)}
                    className={`w-full justify-between rounded-none px-3 py-3 h-auto text-left font-sans text-xs sm:text-sm ${
                      isActive
                        ? 'bg-red-soft text-red-soft-foreground font-semibold'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <span className="pr-2 whitespace-normal leading-snug">
                      {tab.label}
                    </span>
                    <span className="font-mono text-xs shrink-0">
                      {tab.count}
                    </span>
                  </Button>
                )
              })}
            </div>
          </div>

          {/* Right Column (8 cols / ~67%): Hairline-Separated Index List */}
          <div className="lg:col-span-8 border-y border-border divide-y divide-border">
            {filteredExperiences.map((exp) => (
              <ExperienceIndexRow key={exp.id} item={exp} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceIndexRow({ item }: { item: ExperienceItem }) {
  return (
    <div className="py-6 flex flex-col sm:flex-row gap-5 items-start group">
      {/* Monochrome-at-rest Organization Logo Slot */}
      <Link
        to="/pengalaman/$slug"
        params={{ slug: item.slug }}
        className="shrink-0"
        title={`View ${item.title} dossier`}
      >
        <div className="size-12 rounded-md border border-border bg-card p-2 flex items-center justify-center overflow-hidden">
          {item.logoUrl ? (
            <img
              src={item.logoUrl}
              alt={`${item.title} Logo`}
              className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-200 motion-reduce:transition-none"
              loading="lazy"
            />
          ) : (
            <Briefcase className="size-5 text-red" />
          )}
        </div>
      </Link>

      {/* Main Content */}
      <div className="flex-1 min-w-0 space-y-2.5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
          <div className="flex items-baseline gap-2.5 min-w-0">
            <span className="font-mono text-xs font-semibold text-red shrink-0">
              {item.indexCode}
            </span>
            <Link
              to="/pengalaman/$slug"
              params={{ slug: item.slug }}
              className="font-sans font-bold text-lg text-foreground group-hover:text-red transition-colors leading-snug"
            >
              {item.title}
            </Link>
          </div>
          <span className="font-mono text-xs text-muted-foreground shrink-0">
            {item.period}
          </span>
        </div>

        <p className="font-sans text-sm font-medium text-foreground/90">
          {item.role}
        </p>

        <p className="font-sans text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {item.summary}
        </p>

        <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {item.technologies.slice(0, 4).map((tech) => (
              <Badge key={tech} variant="tech">
                {tech}
              </Badge>
            ))}
            {item.technologies.length > 4 && (
              <Badge variant="mono">+{item.technologies.length - 4}</Badge>
            )}
          </div>

          <Link
            to="/pengalaman/$slug"
            params={{ slug: item.slug }}
            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-red hover:underline shrink-0"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
