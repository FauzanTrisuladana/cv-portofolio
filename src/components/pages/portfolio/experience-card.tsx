import { Link } from '@tanstack/react-router'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '#/components/ui/card'
import { Badge } from '#/components/ui/badge'
import type { ExperienceItem } from '#/data/portfolio-data'

export interface ExperienceCardProps {
  experience: ExperienceItem
}

// Kartu Pengalaman Interaktif yang Mengarah ke Detail
export function ExperienceCard({ experience }: ExperienceCardProps) {
  const visibleTechs = experience.technologies.slice(0, 4)
  const remainingCount = experience.technologies.length - visibleTechs.length

  return (
    <Link
      to="/pengalaman/$slug"
      params={{ slug: experience.slug }}
      className="block group outline-none"
    >
      <Card className="hover:border-border cursor-pointer">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <CardTitle className="group-hover:text-primary transition-colors">
              {experience.title}
            </CardTitle>
            <span className="text-xs text-muted-foreground font-sans shrink-0">
              {experience.period}
            </span>
          </div>
          <CardDescription>{experience.role}</CardDescription>
        </CardHeader>
        <CardContent>
          {experience.summary && (
            <p className="text-sm text-foreground/80 font-serif line-clamp-2 mb-3">
              {experience.summary}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-1.5">
            {visibleTechs.map((tech) => (
              <Badge key={tech} variant="secondary" size="sm">
                {tech}
              </Badge>
            ))}
            {remainingCount > 0 && (
              <Badge variant="outline" size="sm">
                +{remainingCount} more
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
