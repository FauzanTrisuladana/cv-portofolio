import * as React from 'react'
import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { getProjectBySlug } from '#/data/portfolio-data'
import type { ProjectItem, ProjectGalleryItem } from '#/data/portfolio-data'
import { Button } from '#/components/ui/button'
import { Badge } from '#/components/ui/badge'
import { Card, CardContent } from '#/components/ui/card'
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Calendar,
  CheckCircle2,
  Sparkles,
  Radio,
  Eye,
  Maximize2,
  X,
  FileText,
  Layers,
  Download,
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
  const project = Route.useLoaderData()
  const [activeModalItem, setActiveModalItem] =
    React.useState<ProjectGalleryItem | null>(null)

  // Listen for Escape key to close modal
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModalItem(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="w-full py-10 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Back Navigation */}
        <div>
          <Link to="/">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              <span>Back to Portfolio Overview</span>
            </Button>
          </Link>
        </div>

        {/* Project Header Case Study Card */}
        <Card className="border-2 border-border/80 p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            {/* Meta Status & Period Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {project.status === 'Live' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Live Platform
                  </span>
                )}
                {project.status === 'Development' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    In Active Development
                  </span>
                )}
                {project.status === 'Completed' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                    <Sparkles className="size-3.5" />
                    Completed
                  </span>
                )}
                <Badge
                  variant="outline"
                  className="text-xs font-sans capitalize"
                >
                  {project.category} Architecture
                </Badge>
              </div>

              <span className="text-xs font-sans text-muted-foreground flex items-center gap-1 font-mono">
                <Calendar className="size-3.5 text-red" />
                {project.period}
              </span>
            </div>

            {/* Project Title & Role */}
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-4xl font-bold font-sans text-foreground leading-tight">
                {project.title}
              </h1>
              <div className="flex items-center gap-2 text-sm font-sans">
                <span className="text-muted-foreground font-medium">Role:</span>
                <Badge
                  variant="redSoft"
                  className="font-semibold text-xs sm:text-sm"
                >
                  {project.role}
                </Badge>
              </div>
            </div>

            {/* Executive Summary */}
            <p className="font-serif text-base sm:text-lg text-muted-foreground leading-relaxed pt-3 border-t border-border/80">
              {project.summary}
            </p>

            {/* Action Buttons: Live URL, System Design, Repositories */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="candFill" size="sm" className="gap-2">
                    <ExternalLink className="size-4" />
                    <span>Open Live Demo</span>
                  </Button>
                </a>
              )}

              {project.adminUrl && (
                <a
                  href={project.adminUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="gap-2">
                    <ExternalLink className="size-4" />
                    <span>Open Admin Panel</span>
                  </Button>
                </a>
              )}

              {project.systemDesignUrl && (
                <a
                  href={project.systemDesignUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="gap-2">
                    <Radio className="size-3.5 text-red" />
                    <span>Interactive System Design</span>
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
                    <Button variant="outline" size="sm" className="gap-2">
                      <Github className="size-4" />
                      <span>Frontend Repository</span>
                    </Button>
                  </a>
                  <a
                    href={project.beRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm" className="gap-2">
                      <Github className="size-4" />
                      <span>Backend Repository</span>
                    </Button>
                  </a>
                </>
              ) : project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="gap-2">
                    <Github className="size-4" />
                    <span>GitHub Repository</span>
                  </Button>
                </a>
              ) : null}
            </div>
          </div>
        </Card>

        {/* Key Features & Architectural Highlights */}
        {project.keyFeatures && project.keyFeatures.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red" />
              <span>Architectural Highlights &amp; Engineering Scope</span>
            </h2>
            <Card>
              <CardContent className="p-6 sm:p-8">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.keyFeatures.map((feat: string, i: number) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="size-5 text-red shrink-0 mt-0.5" />
                      <span className="font-serif text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Technologies & Domain Tooling */}
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red" />
            <span>Technologies &amp; Domain Tooling</span>
          </h2>
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech: string) => (
                  <Badge
                    key={tech}
                    variant="pill"
                    className="text-xs sm:text-sm py-1 px-3 text-foreground"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Gallery / Visual Documentation */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="space-y-6 pt-4">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
                <Layers className="size-6 text-red" />
                <span>System Documentation &amp; Visual Gallery</span>
              </h2>
              <p className="font-serif text-sm text-muted-foreground">
                High-resolution system captures, operational workflows, and
                architecture artifacts. Click any capture to view in full
                resolution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((item, idx) => {
                const isPdf = item.type === 'pdf'

                if (isPdf) {
                  return (
                    <Card
                      key={idx}
                      className="overflow-hidden border border-border/80 flex flex-col justify-between hover:border-red/40 transition-all p-6 group"
                    >
                      <div className="space-y-4">
                        <div className="w-12 h-12 rounded-xl bg-red/10 text-red flex items-center justify-center">
                          <FileText className="size-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-sans font-bold text-base text-foreground group-hover:text-red transition-colors">
                            {item.title}
                          </h3>
                          {item.caption && (
                            <p className="font-serif text-xs text-muted-foreground leading-relaxed">
                              {item.caption}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="pt-6">
                        <a
                          href={encodeURI(item.imageUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block w-full"
                        >
                          <Button
                            variant="candFill"
                            size="sm"
                            className="w-full gap-2 text-xs"
                          >
                            <Download className="size-3.5" />
                            <span>Open &amp; Download Document (PDF)</span>
                          </Button>
                        </a>
                      </div>
                    </Card>
                  )
                }

                return (
                  <Card
                    key={idx}
                    className="overflow-hidden border border-border/80 hover:border-red/40 hover:shadow-lg transition-all group cursor-pointer flex flex-col"
                    onClick={() => setActiveModalItem(item)}
                  >
                    {/* Image Preview Container */}
                    <div className="relative aspect-video w-full bg-secondary/50 overflow-hidden border-b border-border/60">
                      <img
                        src={encodeURI(item.imageUrl)}
                        alt={item.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white">
                        <Maximize2 className="size-5" />
                        <span className="text-xs font-sans font-semibold">
                          View Fullscreen
                        </span>
                      </div>
                    </div>

                    {/* Image Meta Caption */}
                    <div className="p-4 space-y-1 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-sans font-bold text-sm text-foreground group-hover:text-red transition-colors">
                          {item.title}
                        </h3>
                        {item.caption && (
                          <p className="font-serif text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                            {item.caption}
                          </p>
                        )}
                      </div>
                      <div className="pt-2 flex items-center justify-between text-[11px] font-sans text-red font-medium">
                        <span className="flex items-center gap-1">
                          <Eye className="size-3" />
                          <span>Expand Capture</span>
                        </span>
                        <span className="text-muted-foreground font-mono">
                          #{idx + 1}
                        </span>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        {/* Lightbox / Modal for Full-Resolution Image */}
        {activeModalItem && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
            onClick={() => setActiveModalItem(null)}
          >
            <div
              className="relative max-w-5xl w-full bg-card border border-border/80 rounded-2xl overflow-hidden shadow-2xl space-y-0"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-border/80 bg-secondary/30">
                <div className="space-y-0.5">
                  <h3 className="font-sans font-bold text-base sm:text-lg text-foreground truncate max-w-xl">
                    {activeModalItem.title}
                  </h3>
                  {activeModalItem.caption && (
                    <p className="font-serif text-xs text-muted-foreground truncate max-w-xl">
                      {activeModalItem.caption}
                    </p>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full size-8"
                  onClick={() => setActiveModalItem(null)}
                >
                  <X className="size-4" />
                </Button>
              </div>

              {/* Modal Image View */}
              <div className="max-h-[75vh] overflow-auto p-2 bg-black/90 flex items-center justify-center">
                <img
                  src={encodeURI(activeModalItem.imageUrl)}
                  alt={activeModalItem.title}
                  className="max-h-[72vh] w-auto object-contain rounded-lg"
                />
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-3 border-t border-border/80 bg-secondary/30 flex items-center justify-between text-xs font-sans text-muted-foreground">
                <span>
                  Press{' '}
                  <kbd className="px-1.5 py-0.5 rounded bg-muted font-mono text-[10px]">
                    ESC
                  </kbd>{' '}
                  or click anywhere outside to close
                </span>
                <a
                  href={encodeURI(activeModalItem.imageUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red font-medium hover:underline inline-flex items-center gap-1"
                >
                  <span>Open raw image</span>
                  <ExternalLink className="size-3" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
