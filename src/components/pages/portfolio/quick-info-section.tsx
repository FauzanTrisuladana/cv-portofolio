import { SectionHeader } from '#/components/shared/section-header'
import { Badge } from '#/components/ui/badge'
import type {
  EducationItem,
  SocialLink,
  SkillCategory,
} from '#/data/portfolio-data'

export interface QuickInfoSectionProps {
  about: string
  education: EducationItem[]
  socials: SocialLink[]
  skills: SkillCategory[]
}

// Bagian Informasi Ringkas (Tentang, Pendidikan, Keahlian, Sosial)
export function QuickInfoSection({
  about,
  education,
  socials,
  skills,
}: QuickInfoSectionProps) {
  return (
    <section className="grid gap-8 mb-14">
      {/* Tentang */}
      <div className="pb-6 border-b border-border">
        <SectionHeader label="Tentang" />
        <p className="text-base md:text-lg text-foreground/90 font-serif leading-relaxed max-w-2xl">
          {about}
        </p>
      </div>

      {/* Pendidikan */}
      <div className="pb-6 border-b border-border">
        <SectionHeader label="Pendidikan" />
        <div className="space-y-3">
          {education.map((item) => (
            <div
              key={item.institution}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
            >
              <div>
                <p className="text-base md:text-lg font-sans font-medium text-foreground">
                  {item.institution}
                </p>
                {item.degree && (
                  <p className="text-sm text-muted-foreground font-sans">
                    {item.degree}
                    {item.notes ? ` • ${item.notes}` : ''}
                  </p>
                )}
              </div>
              <p className="text-sm text-muted-foreground font-sans shrink-0">
                {item.period}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Keahlian & Keterampilan */}
      <div className="pb-6 border-b border-border">
        <SectionHeader label="Keahlian" />
        <div className="space-y-3">
          {skills.map((group) => (
            <div key={group.category} className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sosial */}
      <div className="pb-6 border-b border-border">
        <SectionHeader label="Sosial & Kontak" />
        <nav aria-label="Social links" className="flex flex-wrap gap-5">
          {socials.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground text-sm font-sans font-medium border-b border-transparent hover:border-foreground transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}
