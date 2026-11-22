import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { getExperienceBySlug } from '#/data/portfolio-data'
import type { ExperienceItem } from '#/data/portfolio-data'
import { Button } from '#/components/ui/button'
import { Badge } from '#/components/ui/badge'
import { Card, CardContent } from '#/components/ui/card'
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Calendar,
  Briefcase,
  CheckCircle2,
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
  const experience = Route.useLoaderData()

  return (
    <div className="w-full py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Back Link */}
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

        {/* Case Study Header Card */}
        <Card className="border-2 border-border/80 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              {/* Organization Logo */}
              <div className="w-16 h-16 rounded-2xl bg-secondary border border-border p-2.5 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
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

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="redSoft" className="capitalize">
                    {experience.category}
                  </Badge>
                  <span className="text-xs font-sans text-muted-foreground flex items-center gap-1">
                    <Calendar className="size-3 text-red" />
                    {experience.period}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-sans text-foreground">
                  {experience.title}
                </h1>
                <p className="text-base sm:text-lg font-sans font-medium text-red">
                  {experience.role}
                </p>
              </div>
            </div>
          </div>

          <p className="font-serif text-base sm:text-lg text-muted-foreground leading-relaxed pt-2 border-t border-border/80">
            {experience.summary}
          </p>

          {/* Action Links */}
          {(experience.liveUrl || experience.repoUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {experience.liveUrl && (
                <a
                  href={experience.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="candFill" size="sm" className="gap-2">
                    <ExternalLink className="size-4" />
                    <span>Live Demonstration</span>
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
                    <Github className="size-4" />
                    <span>GitHub Repository</span>
                  </Button>
                </a>
              )}
            </div>
          )}
        </Card>

        {/* Key Responsibilities & Contributions */}
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red" />
            <span>Key Contributions &amp; Architectural Milestones</span>
          </h2>
          <Card>
            <CardContent className="p-6 sm:p-8">
              <ul className="space-y-4">
                {experience.responsibilities.map((resp: string, i: number) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="size-5 text-red shrink-0 mt-0.5" />
                    <span className="font-serif text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {resp}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Complete Technology Stack */}
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red" />
            <span>Technologies &amp; Domain Tooling</span>
          </h2>
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-2">
                {experience.technologies.map((tech: string) => (
                  <Badge
                    key={tech}
                    variant="pill"
                    className="text-xs sm:text-sm font-sans py-1.5 px-3.5 border-border/80"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
