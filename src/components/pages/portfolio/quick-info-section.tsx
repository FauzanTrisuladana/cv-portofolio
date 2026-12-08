import { getPortfolioData } from '#/data/portfolio-data'
import { Badge } from '#/components/ui/badge'
import { SectionHeader } from '#/components/shared/section-header'
import { ScrollReveal } from '#/components/shared/scroll-reveal'
import { useLocale } from '#/locales'
import { AutobiographyCard } from './autobiography-card'

// Section 04: Formal Education, Competitions & Honors, Philosophy & Memoir
export function QuickInfoSection() {
  const { locale, t } = useLocale()
  const data = getPortfolioData(locale)

  return (
    <section
      id="about"
      className="w-full py-16 lg:py-24 border-t border-border"
    >
      <div className="editorial-container space-y-12">
        <ScrollReveal y={20}>
          <SectionHeader
            indexLabel={t.about.indexLabel}
            title={t.about.title}
            description={t.about.description}
          />
        </ScrollReveal>

        {/* Top Sub-grid: Hairline 2-Column (Education | Competitions & Honors) */}
        <ScrollReveal y={22}>
          <div className="grid grid-cols-1 lg:grid-cols-2 border-y border-border divide-y lg:divide-y-0 lg:divide-x divide-border">
            {/* Formal Education */}
            <div id="education" className="py-8 lg:pr-10 space-y-6">
              <span className="font-mono text-xs uppercase tracking-wider text-red font-semibold block">
                {t.about.educationLabel}
              </span>

              <div className="divide-y divide-border">
                {data.education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="py-5 first:pt-0 last:pb-0 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-sans font-bold text-lg text-foreground">
                        {edu.institution}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        {edu.period}
                      </span>
                    </div>
                    {(edu.major || edu.degree) && (
                      <p className="font-mono text-xs text-red font-medium">
                        {edu.major ?? edu.degree}
                      </p>
                    )}
                    {edu.notes && (
                      <p className="font-sans text-sm text-muted-foreground leading-relaxed pt-1">
                        {edu.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Competitions & Honors */}
            <div className="py-8 lg:pl-10 space-y-6">
              <span className="font-mono text-xs uppercase tracking-wider text-red font-semibold block">
                {t.about.competitionsLabel}
              </span>

              <div className="divide-y divide-border">
                {data.competitions.map((comp) => (
                  <div
                    key={comp.id}
                    className="py-5 first:pt-0 last:pb-0 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-sans font-bold text-base text-foreground">
                        {comp.title}
                      </h3>
                      <Badge variant={comp.isFinalist ? 'redSoft' : 'mono'}>
                        {comp.achievement}
                      </Badge>
                    </div>
                    <p className="font-mono text-xs text-muted-foreground">
                      {comp.division} &bull; {comp.organizer} ({comp.year})
                    </p>
                    <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                      {comp.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom Editorial Split: Passions & Intellectual Interests + Featured Memoir */}
        <ScrollReveal y={24} delay={0.05}>
          <div className="rounded-lg border border-border bg-secondary p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left: Philosophy & Passions */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-red font-semibold block">
                    {t.about.philosophyLabel}
                  </span>
                  <blockquote className="font-serif italic text-xl text-foreground leading-snug">
                    &ldquo;{t.about.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="space-y-3 font-sans text-sm text-muted-foreground leading-relaxed">
                  {data.extendedPhilosophy.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="pt-4 border-t border-border space-y-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-foreground font-semibold block">
                    {t.about.interestsLabel}
                  </span>
                  <ul className="divide-y divide-border border-y border-border">
                    {data.hobbies.map((hobby) => (
                      <li
                        key={hobby}
                        className="py-2 font-sans text-xs sm:text-sm text-foreground/90"
                      >
                        {hobby}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: Featured Autobiography Monograph Card */}
              <div className="lg:col-span-7">
                <AutobiographyCard />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
