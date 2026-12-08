import * as React from 'react'
import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'motion/react'
import { getPortfolioData, getProjectBySlug } from '#/data/portfolio-data'
import type { ProjectItem, ProjectGalleryItem } from '#/data/portfolio-data'
import { Button } from '#/components/ui/button'
import { Badge, ProjectStatusBadge } from '#/components/ui/badge'
import { Tooltip } from '#/components/ui/tooltip'
import { ScrollReveal } from '#/components/shared/scroll-reveal'
import { useLocale } from '#/locales'
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Github,
  Maximize2,
  Radio,
  X,
} from 'lucide-react'

export const Route = createFileRoute('/proyek/$slug')({
  loader: ({ params }): ProjectItem => {
    const project = getProjectBySlug(params.slug)
    if (!project) {
      throw notFound()
    }
    return project
  },
  component: ProjectDetailPage,
})

function ProjectDetailPage() {
  const loaderProject = Route.useLoaderData()
  const { locale, t } = useLocale()
  const project = getProjectBySlug(loaderProject.slug, locale) ?? loaderProject
  const allProjects = getPortfolioData(locale).projects

  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)

  const gallery = project.gallery ?? []
  const imageGallery = gallery.filter((g) => g.type !== 'pdf')
  const activeModalItem: ProjectGalleryItem | null =
    activeIndex !== null ? (imageGallery[activeIndex] ?? null) : null

  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug)
  const prevProject = currentIdx > 0 ? allProjects[currentIdx - 1] : null
  const nextProject =
    currentIdx >= 0 && currentIdx < allProjects.length - 1
      ? allProjects[currentIdx + 1]
      : null

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % imageGallery.length,
        )
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + imageGallery.length) % imageGallery.length,
        )
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, imageGallery.length])

  return (
    <div className="w-full py-10 sm:py-16">
      <div className="editorial-container space-y-12">
        {/* Editorial Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-2 px-0">
              <ArrowLeft className="size-4" />
              <span>{t.projectDetail.backToIndex}</span>
            </Button>
          </Link>
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {t.projectDetail.headerTag} // {project.code}
          </span>
        </div>

        {/* Monograph Header */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <ProjectStatusBadge status={project.status} />
            <Badge variant="mono">{project.categoryLabel}</Badge>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sans tracking-[-0.03em] text-foreground leading-[1.08]">
            {project.title}
          </h1>

          <p className="font-serif text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
            {project.summary}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="default" size="default" className="gap-2">
                  <span>{t.projectDetail.openLivePlatform}</span>
                  <ExternalLink className="size-4" />
                </Button>
              </a>
            )}

            {project.adminUrl && (
              <a
                href={project.adminUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="default" className="gap-2">
                  <span>{t.projectDetail.adminConsole}</span>
                  <ExternalLink className="size-4 text-muted-foreground" />
                </Button>
              </a>
            )}

            {project.systemDesignUrl && (
              <a
                href={project.systemDesignUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="default" className="gap-2">
                  <Radio className="size-4 text-red" />
                  <span>{t.projectDetail.systemDesignSpec}</span>
                </Button>
              </a>
            )}

            {project.feRepoUrl && project.beRepoUrl ? (
              <>
                <a
                  href={project.feRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="default" className="gap-2">
                    <Github className="size-4" />
                    <span>{t.projectDetail.frontendRepo}</span>
                  </Button>
                </a>
                <a
                  href={project.beRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="default" className="gap-2">
                    <Github className="size-4" />
                    <span>{t.projectDetail.backendRepo}</span>
                  </Button>
                </a>
              </>
            ) : project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="default" className="gap-2">
                  <Github className="size-4" />
                  <span>{t.projectDetail.githubRepo}</span>
                </Button>
              </a>
            ) : null}
          </div>
        </div>

        {/* 4-Cell Hairline Metadata Strip */}
        <div className="border-y border-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
          <div className="py-4 sm:px-5 first:sm:pl-0">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block">
              {t.projectDetail.documentId}
            </span>
            <span className="font-mono text-sm font-semibold text-red mt-1 block">
              {project.code}
            </span>
          </div>
          <div className="py-4 sm:px-5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block">
              {t.projectDetail.roleOwnership}
            </span>
            <span className="font-sans text-sm font-semibold text-foreground mt-1 block">
              {project.role}
            </span>
          </div>
          <div className="py-4 sm:px-5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block">
              {t.projectDetail.deliveryTimeline}
            </span>
            <span className="font-mono text-sm font-medium text-foreground mt-1 block">
              {project.period}
            </span>
          </div>
          <div className="py-4 sm:px-5 last:sm:pr-0">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block">
              {t.projectDetail.documentation}
            </span>
            <span className="font-mono text-sm font-medium text-foreground mt-1 block">
              {gallery.length} {t.projectDetail.artifactsSuffix}
            </span>
          </div>
        </div>

        {/* 01 Problem Context & 02 Key Deliverables Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-border">
          <div className="lg:col-span-5 space-y-3">
            <span className="font-mono text-xs uppercase tracking-wider text-red font-semibold block">
              {t.projectDetail.problemHeading}
            </span>
            <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
              {project.problemStatement ?? project.summary}
            </p>
          </div>

          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <div className="lg:col-span-7 space-y-4">
              <span className="font-mono text-xs uppercase tracking-wider text-red font-semibold block">
                {t.projectDetail.deliverablesHeading}
              </span>
              <ol className="border-y border-border divide-y divide-border">
                {project.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="py-3.5 flex items-start gap-4">
                    <span className="font-mono text-xs font-semibold text-red shrink-0 pt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-sans text-sm text-foreground/90 leading-relaxed">
                      {feat}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* 03 System Architecture Diagram Frame & Complete Tech Stack */}
        <div className="space-y-6 pb-12 border-b border-border">
          <span className="font-mono text-xs uppercase tracking-wider text-red font-semibold block">
            {t.projectDetail.architectureHeading}
          </span>

          {project.architectureNodes &&
            project.architectureNodes.length > 0 && (
              <div className="rounded-lg border border-border bg-secondary/40 bg-editorial-grid p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {t.projectDetail.topologyPrefix} // {project.code}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {t.projectDetail.stageFlowLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {project.architectureNodes.map((node, idx) => (
                    <ScrollReveal
                      key={node.layer}
                      delay={idx * 0.06}
                      y={16}
                      className="rounded-md border border-border bg-card p-4 space-y-1.5"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-wider text-red font-semibold block">
                        {t.projectDetail.stagePrefix} 0{idx + 1}
                      </span>
                      <p className="font-sans font-bold text-sm text-foreground">
                        {node.layer}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground">
                        {node.detail}
                      </p>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            )}

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="tech">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* 04 Visual Documentation & 4-Capture Gallery Grid */}
        {gallery.length > 0 && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-red font-semibold">
                {t.projectDetail.galleryHeading}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {t.projectDetail.galleryHint}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {gallery.map((item, idx) => {
                if (item.type === 'pdf') {
                  return (
                    <div
                      key={idx}
                      className="rounded-lg border border-border bg-card p-6 flex flex-col justify-between gap-6"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-red font-semibold">
                            DOC. {String(idx + 1).padStart(2, '0')} // PDF
                          </span>
                          <FileText className="size-4 text-red" />
                        </div>
                        <h3 className="font-sans font-bold text-base text-foreground">
                          {item.title}
                        </h3>
                        {item.caption && (
                          <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                            {item.caption}
                          </p>
                        )}
                      </div>

                      <a
                        href={encodeURI(item.imageUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button
                          variant="default"
                          size="sm"
                          className="w-full gap-2"
                        >
                          <Download className="size-3.5" />
                          <span>{t.projectDetail.downloadPdf}</span>
                        </Button>
                      </a>
                    </div>
                  )
                }

                const imgIdx = imageGallery.findIndex(
                  (img) => img.imageUrl === item.imageUrl,
                )

                return (
                  <ScrollReveal
                    key={idx}
                    delay={(idx % 2) * 0.07}
                    y={20}
                    className="rounded-lg border border-border bg-card overflow-hidden flex flex-col group"
                  >
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-secondary/50">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        FIG. {String(idx + 1).padStart(2, '0')}
                      </span>
                      <Tooltip
                        content={t.projectDetail.expandCapture}
                        side="top"
                        align="end"
                      >
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => setActiveIndex(imgIdx)}
                          aria-label={`${t.projectDetail.expandCapture}: ${item.title}`}
                        >
                          <Maximize2 className="size-3.5" />
                        </Button>
                      </Tooltip>
                    </div>

                    <div
                      onClick={() => setActiveIndex(imgIdx)}
                      className="aspect-video w-full bg-secondary/30 overflow-hidden cursor-pointer border-b border-border"
                    >
                      <img
                        src={encodeURI(item.imageUrl)}
                        alt={item.title}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300 motion-reduce:transition-none"
                        loading="lazy"
                      />
                    </div>

                    <div className="p-4 space-y-1">
                      <h3 className="font-sans font-bold text-sm text-foreground">
                        {item.title}
                      </h3>
                      {item.caption && (
                        <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                          {item.caption}
                        </p>
                      )}
                    </div>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        )}

        {/* Previous / Next Case Study Paginator */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {prevProject ? (
            <Link
              to="/proyek/$slug"
              params={{ slug: prevProject.slug }}
              className="min-w-0 max-w-full"
            >
              <Button
                variant="outline"
                size="default"
                className="gap-2 w-full sm:w-auto max-w-full whitespace-normal h-auto py-2.5 text-left justify-start sm:justify-center"
              >
                <ArrowLeft className="size-4 shrink-0" />
                <span>
                  {prevProject.code}: {prevProject.title}
                </span>
              </Button>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to="/proyek/$slug"
              params={{ slug: nextProject.slug }}
              className="min-w-0 max-w-full"
            >
              <Button
                variant="outline"
                size="default"
                className="gap-2 w-full sm:w-auto max-w-full whitespace-normal h-auto py-2.5 text-left justify-between sm:justify-center"
              >
                <span>
                  {nextProject.code}: {nextProject.title}
                </span>
                <ArrowRight className="size-4 shrink-0" />
              </Button>
            </Link>
          )}
        </div>

        {/* Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {activeModalItem && activeIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-foreground/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
              onClick={() => setActiveIndex(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative max-w-5xl w-full bg-card border border-border rounded-lg overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-secondary/50 gap-4">
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-red block">
                      FIG. {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(imageGallery.length).padStart(2, '0')}
                    </span>
                    <h3 className="font-sans font-bold text-sm sm:text-base text-foreground truncate">
                      {activeModalItem.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {imageGallery.length > 1 && (
                      <>
                        <Tooltip
                          content={t.projectDetail.previousCapture}
                          side="bottom"
                        >
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() =>
                              setActiveIndex(
                                (activeIndex - 1 + imageGallery.length) %
                                  imageGallery.length,
                              )
                            }
                            aria-label={t.projectDetail.previousCapture}
                          >
                            <ChevronLeft className="size-4" />
                          </Button>
                        </Tooltip>
                        <Tooltip
                          content={t.projectDetail.nextCapture}
                          side="bottom"
                        >
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() =>
                              setActiveIndex(
                                (activeIndex + 1) % imageGallery.length,
                              )
                            }
                            aria-label={t.projectDetail.nextCapture}
                          >
                            <ChevronRight className="size-4" />
                          </Button>
                        </Tooltip>
                      </>
                    )}
                    <Tooltip
                      content={t.projectDetail.closeLightbox}
                      side="bottom"
                      align="end"
                    >
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setActiveIndex(null)}
                        aria-label={t.projectDetail.closeLightbox}
                      >
                        <X className="size-4" />
                      </Button>
                    </Tooltip>
                  </div>
                </div>

                <div className="max-h-[75vh] overflow-auto p-3 bg-background flex items-center justify-center">
                  <img
                    src={encodeURI(activeModalItem.imageUrl)}
                    alt={activeModalItem.title}
                    className="max-w-full max-h-[70vh] object-contain"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
