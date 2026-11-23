import { Link } from '@tanstack/react-router'
import type { ProjectItem } from '#/data/portfolio-data'
import { portfolioData } from '#/data/portfolio-data'
import { Card, CardHeader, CardContent } from '#/components/ui/card'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { SectionHeader } from '#/components/shared/section-header'
import { Github, Sparkles, ArrowUpRight, Radio } from 'lucide-react'

const STATUS_ORDER: Record<string, number> = {
  Development: 1,
  Live: 2,
  Completed: 3,
}

export function ProjectsSection() {
  const sortedProjects = [...portfolioData.projects].sort((a, b) => {
    const orderA = STATUS_ORDER[a.status ?? 'Development'] ?? 99
    const orderB = STATUS_ORDER[b.status ?? 'Development'] ?? 99
    return orderA - orderB
  })

  return (
    <section id="projects" className="w-full py-16 border-t border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Engineering &amp; System Architecture"
          title="Featured Projects &amp; Software Delivery"
          description="A curated gallery of software systems, web platforms, and mobile solutions engineered as Technical Project Manager and Full-Stack Developer."
        />

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}

function getCategoryBadgeLabel(project: ProjectItem) {
  if (project.id === 'presensi-kpri-bina-sejahtera') {
    return 'Android & Web Dashboard'
  }
  if (project.id === 'deteksi-keramaian-ap-pmld') {
    return 'Network Telemetry'
  }
  if (project.id === 'bbj-update-sistem') {
    return 'Full-Stack Web Platform'
  }
  if (project.id === 'akuntansi-pemuda-nogotirto-5') {
    return 'Financial Web App'
  }
  if (project.id === 'web-voting-lomba-nogotirto-5') {
    return 'Real-Time Voting Web'
  }
  if (project.id === 'cerdas-cermat-proyektor-nogotirto') {
    return 'Interactive Live Quiz'
  }
  if (project.id === 'akuntansi-koperasi-trisula') {
    return 'Cooperative Web System'
  }
  if (project.id === 'trisula-link-shortener') {
    return 'URL Shortener & Analytics'
  }
  if (project.category === 'iot' || project.category === 'network') {
    return 'Network Telemetry'
  }
  if (project.category === 'mobile') return 'Mobile & Web'
  return `${project.category} System`
}

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem
  index: number
}) {
  return (
    <Card className="h-full flex flex-col justify-between hover:border-red/40 hover:shadow-lg transition-all duration-300 group">
      <CardHeader className="p-6 pb-4 space-y-4">
        {/* Top Meta Row: Status & Category */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {project.status === 'Live' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-sans font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Platform
              </span>
            )}
            {project.status === 'Development' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-sans font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                In Development
              </span>
            )}
            {project.status === 'Completed' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-sans font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                <Sparkles className="size-3" />
                Completed
              </span>
            )}
          </div>

          <Badge variant="outline" className="text-[11px] font-sans">
            {getCategoryBadgeLabel(project)}
          </Badge>
        </div>

        {/* Project Title & Role */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-mono text-muted-foreground block">
            PROJ-0{index + 1} • {project.period}
          </span>
          <Link
            to="/proyek/$slug"
            params={{ slug: project.slug }}
            className="group/title block"
          >
            <h3 className="font-sans font-bold text-lg text-foreground group-hover/title:text-red transition-colors leading-snug">
              {project.title}
            </h3>
          </Link>
          <div className="flex items-center gap-2 text-xs font-sans text-muted-foreground pt-0.5">
            <span className="font-semibold text-foreground/90">Role:</span>
            <Badge variant="redSoft" className="text-[11px]">
              {project.role}
            </Badge>
          </div>
        </div>

        {/* Executive Summary */}
        <p className="font-serif text-sm text-muted-foreground leading-relaxed">
          {project.summary}
        </p>
      </CardHeader>

      <CardContent className="p-6 pt-0 space-y-5">
        {/* Tech Stack Pills */}
        <div className="space-y-2 pt-3 border-t border-border/70">
          <span className="text-[11px] font-sans font-semibold text-muted-foreground uppercase tracking-wider block">
            Tech Architecture
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <Badge
                key={tech}
                variant="pill"
                className="text-[11px] font-sans py-0.5 px-2 text-muted-foreground"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Action Buttons: Live URL, System Design, Repositories */}
        <div className="pt-2 flex flex-wrap items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[120px]"
            >
              <Button
                size="sm"
                className="w-full text-xs font-sans gap-1.5 shadow-xs"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="size-3.5" />
              </Button>
            </a>
          )}

          {project.adminUrl && (
            <a
              href={project.adminUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[120px]"
            >
              <Button
                size="sm"
                variant="outline"
                className="w-full text-xs font-sans gap-1.5"
              >
                <span>Admin Panel</span>
                <ArrowUpRight className="size-3.5 opacity-70" />
              </Button>
            </a>
          )}

          {project.systemDesignUrl && (
            <a
              href={project.systemDesignUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[120px]"
            >
              <Button
                size="sm"
                variant="outline"
                className="w-full text-xs font-sans gap-1.5"
              >
                <Radio className="size-3 text-red" />
                <span>System Design</span>
              </Button>
            </a>
          )}

          {/* Dual Repos (FE & BE) or Single Repo */}
          {project.feRepoUrl && project.beRepoUrl ? (
            <div className="flex items-center gap-1.5 w-full">
              <a
                href={project.feRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full text-[11px] font-sans gap-1"
                >
                  <Github className="size-3" />
                  <span>Frontend</span>
                </Button>
              </a>
              <a
                href={project.beRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full text-[11px] font-sans gap-1"
                >
                  <Github className="size-3" />
                  <span>Backend</span>
                </Button>
              </a>
            </div>
          ) : project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={project.liveUrl ? '' : 'w-full'}
            >
              <Button
                size="sm"
                variant="outline"
                className="text-xs font-sans gap-1.5"
              >
                <Github className="size-3.5" />
                <span>Repository</span>
              </Button>
            </a>
          ) : null}
        </div>

        {/* Case Study & Gallery Link */}
        <div className="pt-3 border-t border-border/70 flex items-center justify-between">
          <Link
            to="/proyek/$slug"
            params={{ slug: project.slug }}
            className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-red hover:underline group-hover:translate-x-0.5 transition-transform"
          >
            <span>View Case Study &amp; Gallery</span>
            <ArrowUpRight className="size-3.5" />
          </Link>

          {project.gallery && project.gallery.length > 0 && (
            <span className="text-[11px] font-sans text-muted-foreground font-mono">
              {project.gallery.length} captures
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
