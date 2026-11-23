import { portfolioData } from '#/data/portfolio-data'
import { Card, CardHeader, CardTitle, CardContent } from '#/components/ui/card'
import { Badge } from '#/components/ui/badge'
import { SectionHeader } from '#/components/shared/section-header'
import { GraduationCap, Briefcase, Heart, Layers, Trophy } from 'lucide-react'

export function QuickInfoSection() {
  return (
    <section id="about" className="w-full py-12 border-t border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Profile &amp; Background"
          title="About, Education &amp; Core Competencies"
          description="A summary of academic journey, technical project management capabilities, engineering architecture, and personal interests."
        />

        <div className="space-y-8">
          {/* Row 1: Core Narrative & Formal Education (Balanced 2-Column Grid) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Personal Narrative & Philosophy */}
            <div className="lg:col-span-6">
              <Card className="h-full flex flex-col">
                <CardHeader>
                  <div className="flex items-center gap-2 text-red mb-1">
                    <Layers className="size-5" />
                    <span className="text-xs font-sans uppercase font-bold tracking-wider">
                      Core Philosophy
                    </span>
                  </div>
                  <CardTitle>
                    Project Manager &amp; Full-Stack Developer
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between space-y-6 font-serif text-muted-foreground text-sm sm:text-base leading-relaxed">
                  <div className="space-y-4">
                    <p>
                      As an engineering undergraduate at Universitas Gadjah Mada
                      (UGM), my core competence is anchored in{' '}
                      <strong className="text-foreground font-sans">
                        Technical Project Management &amp; Full-Stack
                        Engineering
                      </strong>
                      . I operate as a strategic facilitator and technical lead
                      who understands system architecture, database design, and
                      end-to-end product delivery.
                    </p>
                    <p>
                      With a T-shaped engineering mindset, I bridge the gap
                      between complex software engineering, stakeholders, and
                      operational execution—coordinating development teams,
                      scoping sprint backlogs, and ensuring software is
                      delivered on schedule with high reliability.
                    </p>
                    <p>
                      From orchestrating modern stack migrations at Berbagi
                      Bites Jogja to governing multi-disciplinary student
                      committees, I thrive on turning ambitious technical ideas
                      into structured, high-impact results.
                    </p>
                  </div>

                  {/* Hobbies & Passions */}
                  <div className="pt-4 border-t border-border/80">
                    <div className="flex items-center gap-1.5 text-xs font-sans font-semibold text-foreground mb-2">
                      <Heart className="size-3.5 text-red" />
                      <span>Passions &amp; Interests:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {portfolioData.hobbies.map((hobby) => (
                        <Badge
                          key={hobby}
                          variant="secondary"
                          className="text-[11px]"
                        >
                          {hobby}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Education Timeline */}
            <div className="lg:col-span-6">
              <Card id="education" className="h-full flex flex-col">
                <CardHeader>
                  <div className="flex items-center gap-2 text-red mb-1">
                    <GraduationCap className="size-5" />
                    <span className="text-xs font-sans uppercase font-bold tracking-wider">
                      Academic Background
                    </span>
                  </div>
                  <CardTitle>Formal Education</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 flex-1">
                  <div className="relative pl-6 border-l-2 border-red/30 space-y-6">
                    {portfolioData.education.map((edu, idx) => (
                      <div key={idx} className="relative group">
                        {/* Timeline Dot */}
                        <span className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-background border-2 border-red group-hover:bg-red transition-colors" />
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <h4 className="font-sans font-bold text-base text-foreground">
                            {edu.institution}
                          </h4>
                          <Badge
                            variant="redSoft"
                            className="w-fit text-[11px] font-sans"
                          >
                            {edu.period}
                          </Badge>
                        </div>
                        {edu.major && (
                          <p className="text-xs font-sans font-semibold text-red mt-0.5">
                            {edu.major}
                          </p>
                        )}
                        {edu.degree && !edu.major && (
                          <p className="text-xs font-sans text-muted-foreground mt-0.5">
                            {edu.degree}
                          </p>
                        )}
                        {edu.notes && (
                          <p className="text-xs font-serif text-muted-foreground mt-1 leading-relaxed">
                            {edu.notes}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Competitions & Honors */}
                  <div className="pt-5 border-t border-border/80 space-y-3">
                    <div className="flex items-center gap-1.5 text-xs font-sans font-semibold text-foreground">
                      <Trophy className="size-3.5 text-red" />
                      <span>Competitions &amp; Honors:</span>
                    </div>
                    <div className="space-y-3">
                      {portfolioData.competitions.map((comp) => (
                        <div
                          key={comp.id}
                          className="p-3 rounded-lg bg-secondary/40 border border-border/60 space-y-1"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                            <span className="font-sans font-bold text-xs text-foreground">
                              {comp.title}
                            </span>
                            <Badge
                              variant={comp.isFinalist ? 'redSoft' : 'outline'}
                              className="w-fit text-[10px] font-sans"
                            >
                              {comp.achievement}
                            </Badge>
                          </div>
                          <p className="text-[11px] font-sans text-red font-medium">
                            {comp.division} • {comp.organizer} ({comp.year})
                          </p>
                          <p className="text-xs font-serif text-muted-foreground leading-relaxed">
                            {comp.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Row 2: Skills & Competencies (Full-Width 3-Column Grid) */}
          <Card id="skills" className="overflow-hidden">
            <CardHeader>
              <div className="flex items-center gap-2 text-red mb-1">
                <Briefcase className="size-5" />
                <span className="text-xs font-sans uppercase font-bold tracking-wider">
                  Competencies &amp; Domain Capabilities
                </span>
              </div>
              <CardTitle>Skills &amp; Capabilities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {portfolioData.skills.map((skillGroup) => (
                  <div
                    key={skillGroup.category}
                    className="space-y-3 p-4 rounded-xl bg-secondary/30 border border-border/60 flex flex-col justify-start"
                  >
                    <span className="text-xs uppercase font-sans font-bold tracking-wider text-foreground block border-b border-border/60 pb-2">
                      {skillGroup.category}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {skillGroup.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="pill"
                          className="text-xs font-sans py-1 px-2.5 hover:border-red/40 hover:text-red transition-colors"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
