import * as React from 'react'
import { Link } from '@tanstack/react-router'
import { portfolioData } from '#/data/portfolio-data'
import type { ExperienceItem } from '#/data/portfolio-data'
import { Card, CardContent } from '#/components/ui/card'
import { Badge } from '#/components/ui/badge'
import { SectionHeader } from '#/components/shared/section-header'
import { ArrowUpRight, Calendar, Briefcase } from 'lucide-react'

type CategoryFilter = 'all' | 'organization' | 'committee' | 'creative'

export function ExperienceSection() {
  const [activeCategory, setActiveCategory] =
    React.useState<CategoryFilter>('all')

  const filteredExperiences = React.useMemo(() => {
    if (activeCategory === 'all') return portfolioData.experiences
    return portfolioData.experiences.filter(
      (item) => item.category === activeCategory,
    )
  }, [activeCategory])

  const categoryCounts = React.useMemo(() => {
    return {
      all: portfolioData.experiences.length,
      organization: portfolioData.experiences.filter(
        (i) => i.category === 'organization',
      ).length,
      committee: portfolioData.experiences.filter(
        (i) => i.category === 'committee',
      ).length,
      creative: portfolioData.experiences.filter(
        (i) => i.category === 'creative',
      ).length,
    }
  }, [])

  return (
    <section id="experience" className="w-full py-16 border-t border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <SectionHeader
            tag="Curriculum Vitae"
            title="Experience &amp; Leadership"
            description="Track record of engineering roles, student government governance, multimedia broadcast coordination, and community service."
            className="mb-0"
          />

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-secondary border border-border/80 w-fit">
            {(
              [
                { id: 'all', label: 'All Experiences' },
                { id: 'organization', label: 'Leadership' },
                { id: 'committee', label: 'Committees' },
                { id: 'creative', label: 'Creative & Music' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-1 rounded-full text-xs font-sans font-medium transition-all cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-red text-white shadow-xs font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.label} ({categoryCounts[tab.id]})
              </button>
            ))}
          </div>
        </div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredExperiences.map((exp, index) => (
            <ExperienceCardItem key={exp.id} item={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceCardItem({
  item,
  index,
}: {
  item: ExperienceItem
  index: number
}) {
  return (
    <Card className="h-full flex flex-col justify-between hover:border-red/40 hover:shadow-md transition-all duration-300 group">
      <CardContent className="p-6 space-y-5 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          {/* Header Row: Logo & Period */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              {/* Organization Logo Container */}
              <div className="w-12 h-12 rounded-xl bg-secondary/80 border border-border flex items-center justify-center p-2 shrink-0 group-hover:scale-105 transition-transform overflow-hidden">
                {item.logoUrl ? (
                  <img
                    src={item.logoUrl}
                    alt={`${item.title} Logo`}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <Briefcase className="size-5 text-red" />
                )}
              </div>

              <div>
                <span className="text-[11px] font-sans font-mono text-muted-foreground uppercase tracking-wider block">
                  #{String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-sans font-bold text-lg text-foreground group-hover:text-red transition-colors leading-snug">
                  {item.title}
                </h3>
              </div>
            </div>

            <Badge variant="redSoft" className="shrink-0 text-[11px] font-sans">
              <Calendar className="size-3 mr-1" />
              {item.period}
            </Badge>
          </div>

          {/* Role Title */}
          <div className="pt-1">
            <p className="text-sm font-sans font-semibold text-foreground/90">
              {item.role}
            </p>
          </div>

          {/* Executive Summary */}
          <p className="font-serif text-sm text-muted-foreground leading-relaxed line-clamp-3">
            {item.summary}
          </p>
        </div>

        {/* Footer: Tech Stack Pills & Detail Case Study Link */}
        <div className="space-y-4 pt-4 border-t border-border/70">
          <div className="flex flex-wrap gap-1.5">
            {item.technologies.slice(0, 4).map((tech) => (
              <Badge
                key={tech}
                variant="pill"
                className="text-[11px] font-sans py-0.5 px-2 text-muted-foreground"
              >
                {tech}
              </Badge>
            ))}
            {item.technologies.length > 4 && (
              <Badge
                variant="outline"
                className="text-[10px] font-sans py-0.5 px-1.5"
              >
                +{item.technologies.length - 4} more
              </Badge>
            )}
          </div>

          <Link
            to="/pengalaman/$slug"
            params={{ slug: item.slug }}
            className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-red hover:underline group-hover:translate-x-0.5 transition-transform"
          >
            <span>View Full Case Study</span>
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
