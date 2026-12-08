import { Link } from '@tanstack/react-router'
import type { ProjectItem } from '#/data/portfolio-data'
import { getPortfolioData } from '#/data/portfolio-data'
import { Card } from '#/components/ui/card'
import { Badge, ProjectStatusBadge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Tooltip } from '#/components/ui/tooltip'
import { SectionHeader } from '#/components/shared/section-header'
import { ScrollReveal } from '#/components/shared/scroll-reveal'
import { useLocale } from '#/locales'
import { ArrowUpRight, Github, Radio } from 'lucide-react'

// Tiered Projects Section: Tier 1 Flagship Case Studies + Tier 2 Secondary Builds Index
export function ProjectsSection() {
  const { locale, t } = useLocale()
  const data = getPortfolioData(locale)
  const flagshipProjects = data.projects.filter((p) => p.tier === 'flagship')
  const indexProjects = data.projects.filter((p) => p.tier === 'index')

  return (
    <section id="projects" className="w-full py-16 lg:py-24">
      <div className="editorial-container space-y-12">
        <ScrollReveal y={20}>
          <SectionHeader
            indexLabel={t.projects.indexLabel}
            title={t.projects.title}
            description={t.projects.description}
            metaRight={`${String(data.projects.length).padStart(2, '0')} ${t.projects.documentedSuffix}`}
          />
        </ScrollReveal>

        {/* Tier 1: 4 Flagship Case Study Cards */}
        <div className="space-y-8">
          {flagshipProjects.map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 0.05} y={24}>
              <FlagshipProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>

        {/* Tier 2: Secondary Builds Index (Hairline Editorial Table) */}
        <div className="pt-6 space-y-4">
          <ScrollReveal y={16}>
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2">
                <span className="size-1.5 bg-red shrink-0" />
                <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground font-medium">
                  {t.projects.moreShippedTitle} ({indexProjects.length})
                </h3>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground hidden sm:inline">
                {t.projects.clickRowHint}
              </span>
            </div>
          </ScrollReveal>

          <div className="border-y border-border divide-y divide-border">
            {indexProjects.map((project, idx) => (
              <ScrollReveal key={project.id} delay={idx * 0.04} y={16}>
                <CompactProjectRow project={project} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FlagshipProjectCard({ project }: { project: ProjectItem }) {
  const { t } = useLocale()
  const displayTags = project.featuredTags ?? project.technologies.slice(0, 5)
  const remainingCount = Math.max(
    0,
    project.technologies.length - displayTags.length,
  )
  const previewImage = project.gallery?.find((g) => g.type !== 'pdf')?.imageUrl
  const captureCount = project.gallery?.length ?? 0
  const captureWord =
    captureCount === 1 ? t.projects.captureSingular : t.projects.capturePlural

  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual Column (7 cols): Mockup Frame + Mini Architecture Flow */}
        <div className="lg:col-span-7 bg-secondary/40 bg-editorial-grid border-b lg:border-b-0 lg:border-r border-border p-4 sm:p-6 flex flex-col justify-between gap-4">
          {/* Browser / Artifact Frame */}
          <div className="rounded-md border border-border bg-card overflow-hidden">
            <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-secondary/60">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {project.code} // {project.categoryLabel}
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                {captureCount} {captureWord}
              </span>
            </div>
            {previewImage ? (
              <Link
                to="/proyek/$slug"
                params={{ slug: project.slug }}
                className="block aspect-video w-full overflow-hidden bg-secondary/30 group"
              >
                <img
                  src={encodeURI(previewImage)}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300 motion-reduce:transition-none"
                  loading="lazy"
                />
              </Link>
            ) : (
              <div className="aspect-video w-full flex items-center justify-center font-mono text-xs text-muted-foreground">
                {t.projects.artifactSlot}
              </div>
            )}
          </div>

          {/* Mini System Architecture Flow */}
          {project.architectureNodes &&
            project.architectureNodes.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {project.architectureNodes.map((node, idx) => (
                  <div
                    key={node.layer}
                    className="rounded border border-border bg-card px-2.5 py-2 space-y-0.5"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-red block">
                      0{idx + 1} {node.layer}
                    </span>
                    <span className="font-mono text-[11px] text-foreground block truncate">
                      {node.detail}
                    </span>
                  </div>
                ))}
              </div>
            )}
        </div>

        {/* Right Spec Sheet Column (5 cols) */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            {/* Code, Period & Status */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="font-semibold text-red whitespace-nowrap">
                  {project.code}
                </span>
                <span className="text-muted-foreground">&bull;</span>
                <span className="text-muted-foreground whitespace-nowrap">
                  {project.period}
                </span>
              </div>
              <ProjectStatusBadge status={project.status} />
            </div>

            {/* Title & Role */}
            <div className="space-y-1.5">
              <Link
                to="/proyek/$slug"
                params={{ slug: project.slug }}
                className="group/title block"
              >
                <h3 className="font-sans font-bold text-xl sm:text-2xl text-foreground group-hover/title:text-red transition-colors leading-snug">
                  {project.title}
                </h3>
              </Link>
              <p className="font-mono text-xs text-muted-foreground">
                {t.projects.rolePrefix}{' '}
                <span className="text-foreground font-medium">
                  {project.role}
                </span>
              </p>
            </div>

            {/* Grounded Summary */}
            <p className="font-sans text-sm text-muted-foreground leading-relaxed">
              {project.summary}
            </p>

            {/* Max 5 Tech Tags + Overflow Counter */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {displayTags.map((tech) => (
                <Badge key={tech} variant="tech">
                  {tech}
                </Badge>
              ))}
              {remainingCount > 0 && (
                <Badge variant="mono">
                  +{remainingCount} {t.projects.moreSuffix}
                </Badge>
              )}
            </div>
          </div>

          {/* Actions Footer */}
          <div className="pt-4 border-t border-border flex flex-wrap items-center gap-2">
            <Link to="/proyek/$slug" params={{ slug: project.slug }}>
              <Button variant="default" size="sm" className="gap-1.5">
                <span>
                  {t.projects.caseStudyBtn} ({captureCount} {captureWord})
                </span>
                <ArrowUpRight className="size-3.5" />
              </Button>
            </Link>

            {project.systemDesignUrl && (
              <a
                href={project.systemDesignUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Radio className="size-3.5 text-red" />
                  <span>{t.projects.systemDesignBtn}</span>
                </Button>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm" className="gap-1.5">
                  <span>{t.projects.liveDemoBtn}</span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground" />
                </Button>
              </a>
            )}

            {project.repoUrl && (
              <Tooltip content={t.projects.repoTooltip} side="top">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    aria-label={`${project.title} ${t.projects.repoTooltip}`}
                  >
                    <Github className="size-3.5" />
                  </Button>
                </a>
              </Tooltip>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}

function CompactProjectRow({ project }: { project: ProjectItem }) {
  const { t } = useLocale()
  const topTech = project.technologies.slice(0, 3)
  const extraTech = Math.max(0, project.technologies.length - topTech.length)

  return (
    <div className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start lg:items-center group hover:bg-secondary/30 transition-colors sm:px-2 sm:-mx-2 rounded">
      {/* Code & Period */}
      <div className="lg:col-span-2 flex items-center lg:flex-col lg:items-start gap-2 lg:gap-0.5">
        <span className="font-mono text-xs font-semibold text-red whitespace-nowrap">
          {project.code}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground whitespace-nowrap">
          {project.period}
        </span>
      </div>

      {/* Title, Category & Role */}
      <div className="lg:col-span-5 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/proyek/$slug"
            params={{ slug: project.slug }}
            className="font-sans font-bold text-base text-foreground group-hover:text-red transition-colors"
          >
            {project.title}
          </Link>
          <Badge variant="mono">{project.categoryLabel}</Badge>
        </div>
        <p className="font-mono text-xs text-muted-foreground">
          {project.role}
        </p>
      </div>

      {/* Top Tech Tags */}
      <div className="lg:col-span-3 flex flex-wrap items-center gap-1.5">
        {topTech.map((tech) => (
          <Badge key={tech} variant="tech">
            {tech}
          </Badge>
        ))}
        {extraTech > 0 && <Badge variant="mono">+{extraTech}</Badge>}
      </div>

      {/* Status & Links */}
      <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-2">
        <ProjectStatusBadge status={project.status} />
        <Tooltip
          content={`${project.code} ${t.projects.openCaseStudyTooltip}`}
          side="top"
          align="end"
        >
          <Link to="/proyek/$slug" params={{ slug: project.slug }}>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              aria-label={`${project.title} ${t.projects.openCaseStudyTooltip}`}
            >
              <ArrowUpRight className="size-3.5" />
            </Button>
          </Link>
        </Tooltip>
      </div>
    </div>
  )
}
