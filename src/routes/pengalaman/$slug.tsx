import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { getExperienceBySlug, getPortfolioData } from '#/data/portfolio-data'
import type { ExperienceItem } from '#/data/portfolio-data'
import { Button } from '#/components/ui/button'
import { Badge } from '#/components/ui/badge'
import { ScrollReveal } from '#/components/shared/scroll-reveal'
import { useLocale } from '#/locales'
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  ExternalLink,
  Github,
} from 'lucide-react'

export const Route = createFileRoute('/pengalaman/$slug')({
  loader: ({ params }): ExperienceItem => {
    const experience = getExperienceBySlug(params.slug)
    if (!experience) {
      throw notFound()
    }
    return experience
  },
  component: ExperienceDetailPage,
})

function ExperienceDetailPage() {
  const loaderExperience = Route.useLoaderData()
  const { locale, t } = useLocale()
  const experience =
    getExperienceBySlug(loaderExperience.slug, locale) ?? loaderExperience
  const allExperiences = getPortfolioData(locale).experiences

  const currentIdx = allExperiences.findIndex((e) => e.slug === experience.slug)
  const prevExp = currentIdx > 0 ? allExperiences[currentIdx - 1] : null
  const nextExp =
    currentIdx >= 0 && currentIdx < allExperiences.length - 1
      ? allExperiences[currentIdx + 1]
      : null

  return (
    <div className="w-full py-10 sm:py-16">
      <div className="editorial-container space-y-12">
        {/* Editorial Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-2 px-0">
              <ArrowLeft className="size-4" />
              <span>{t.experienceDetail.backToIndex}</span>
            </Button>
          </Link>
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {t.experienceDetail.headerTag} // {experience.indexCode}
          </span>
        </div>

        {/* Header Monograph */}
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="size-16 rounded-lg border border-border bg-card p-2.5 flex items-center justify-center shrink-0 overflow-hidden">
            {experience.logoUrl ? (
              <img
                src={experience.logoUrl}
                alt={`${experience.title} Logo`}
                className="w-full h-full object-contain"
              />
            ) : (
              <Briefcase className="size-7 text-red" />
            )}
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="redSoft" className="capitalize">
                {experience.category}
              </Badge>
              <Badge variant="mono">{experience.period}</Badge>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold font-sans tracking-[-0.03em] text-foreground leading-[1.1]">
              {experience.title}
            </h1>

            <p className="font-sans text-base sm:text-lg font-semibold text-red">
              {experience.role}
            </p>

            <p className="font-serif text-base text-muted-foreground leading-relaxed max-w-3xl pt-1">
              {experience.summary}
            </p>

            {(experience.liveUrl || experience.repoUrl) && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {experience.liveUrl && (
                  <a
                    href={experience.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="default" size="sm" className="gap-2">
                      <span>{t.experienceDetail.openLivePlatform}</span>
                      <ExternalLink className="size-3.5" />
                    </Button>
                  </a>
                )}
                {experience.repoUrl && (
                  <a
                    href={experience.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm" className="gap-2">
                      <Github className="size-3.5" />
                      <span>{t.experienceDetail.githubRepo}</span>
                    </Button>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 3-Cell Hairline Metadata Strip */}
        <div className="border-y border-border grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
          <div className="py-4 sm:px-5 first:sm:pl-0">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block">
              {t.experienceDetail.indexCode}
            </span>
            <span className="font-mono text-sm font-semibold text-red mt-1 block">
              {experience.indexCode}
            </span>
          </div>
          <div className="py-4 sm:px-5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block">
              {t.experienceDetail.tenure}
            </span>
            <span className="font-mono text-sm font-medium text-foreground mt-1 block">
              {experience.period}
            </span>
          </div>
          <div className="py-4 sm:px-5 last:sm:pr-0">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block">
              {t.experienceDetail.domain}
            </span>
            <span className="font-sans text-sm font-semibold text-foreground capitalize mt-1 block">
              {experience.category}
            </span>
          </div>
        </div>

        {/* Responsibilities & Tooling */}
        <ScrollReveal y={20}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono text-xs uppercase tracking-wider text-red font-semibold block">
                {t.experienceDetail.contributionsHeading}
              </span>
              <ol className="border-y border-border divide-y divide-border">
                {experience.responsibilities.map((resp, idx) => (
                  <li key={idx} className="py-4 flex items-start gap-4">
                    <span className="font-mono text-xs font-semibold text-red shrink-0 pt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-sans text-sm sm:text-base text-foreground/90 leading-relaxed">
                      {resp}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <span className="font-mono text-xs uppercase tracking-wider text-red font-semibold block">
                {t.experienceDetail.toolingHeading}
              </span>
              <div className="flex flex-wrap gap-2">
                {experience.technologies.map((tech) => (
                  <Badge key={tech} variant="tech">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Previous / Next Experience Paginator */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {prevExp ? (
            <Link
              to="/pengalaman/$slug"
              params={{ slug: prevExp.slug }}
              className="min-w-0 max-w-full"
            >
              <Button
                variant="outline"
                size="default"
                className="gap-2 w-full sm:w-auto max-w-full whitespace-normal h-auto py-2.5 text-left justify-start sm:justify-center"
              >
                <ArrowLeft className="size-4 shrink-0" />
                <span>
                  {prevExp.indexCode}: {prevExp.title}
                </span>
              </Button>
            </Link>
          ) : (
            <div />
          )}

          {nextExp && (
            <Link
              to="/pengalaman/$slug"
              params={{ slug: nextExp.slug }}
              className="min-w-0 max-w-full"
            >
              <Button
                variant="outline"
                size="default"
                className="gap-2 w-full sm:w-auto max-w-full whitespace-normal h-auto py-2.5 text-left justify-between sm:justify-center"
              >
                <span>
                  {nextExp.indexCode}: {nextExp.title}
                </span>
                <ArrowRight className="size-4 shrink-0" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
