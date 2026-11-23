import { portfolioData } from '#/data/portfolio-data'
import { Button } from '#/components/ui/button'
import { Badge } from '#/components/ui/badge'
import {
  ArrowDown,
  BookOpen,
  FileText,
  MapPin,
  GraduationCap,
  Sparkles,
  ExternalLink,
} from 'lucide-react'

export function HeroCandidate() {
  return (
    <section className="relative w-full pt-8 pb-16 sm:pt-12 sm:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Narrative & Candidate Details */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-soft border border-red/20 shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-red animate-ping" />
              <span className="text-xs font-sans font-semibold text-red-soft-foreground tracking-wide uppercase">
                {portfolioData.badgeStatus}
              </span>
            </div>

            {/* Candidate Headline & Name */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-sans tracking-tight text-foreground leading-[1.15]">
                {portfolioData.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium font-sans text-red">
                {portfolioData.headline}
              </p>
            </div>

            {/* Narrative Summary */}
            <p className="text-sm sm:text-base font-serif text-muted-foreground leading-relaxed max-w-2xl">
              {portfolioData.about}
            </p>

            {/* Fast Facts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {portfolioData.fastFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-card border border-border/80 shadow-2xs"
                >
                  <div className="p-1.5 rounded-lg bg-red-soft text-red shrink-0 mt-0.5">
                    {fact.label === 'Institution' ? (
                      <GraduationCap className="size-4" />
                    ) : fact.label === 'Location' ? (
                      <MapPin className="size-4" />
                    ) : (
                      <Sparkles className="size-4" />
                    )}
                  </div>
                  <div>
                    <span className="text-[11px] font-sans uppercase font-semibold text-muted-foreground block">
                      {fact.label}
                    </span>
                    <span className="text-xs font-sans font-medium text-foreground block">
                      {fact.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href="/cv-fauzan-trisuladana.pdf"
                download="CV_Muhammad_Fauzan_Putra_Trisuladana.pdf"
                className="cursor-pointer"
                title="Download Official Curriculum Vitae (PDF)"
              >
                <Button
                  variant="candFill"
                  size="lg"
                  className="gap-2 shadow-md"
                >
                  <FileText className="size-4" />
                  <span>Download CV (PDF)</span>
                </Button>
              </a>
              <a href="#experience">
                <Button variant="candOutline" size="lg" className="gap-2">
                  <span>Explore Experience</span>
                  <ArrowDown className="size-4" />
                </Button>
              </a>
              <a href="#autobiography">
                <Button
                  variant="ghost"
                  size="lg"
                  className="gap-2 text-muted-foreground hover:text-foreground"
                >
                  <BookOpen className="size-4" />
                  <span>Autobiography</span>
                </Button>
              </a>
            </div>

            {/* Social Pill Strip */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="text-xs font-sans font-medium text-muted-foreground mr-1">
                Connect:
              </span>
              {portfolioData.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border/60 transition-colors"
                >
                  <span>{social.name}</span>
                  <ExternalLink className="size-3 text-muted-foreground" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Grand Portrait Frame (Candidate Style) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Background Monogram Watermark */}
              <div
                aria-hidden="true"
                className="absolute -top-12 -right-8 text-[140px] sm:text-[180px] font-black font-sans text-red/10 select-none pointer-events-none leading-none z-0"
              >
                FT
              </div>

              {/* Main Portrait Frame */}
              <div className="relative z-10 p-3 sm:p-4 rounded-3xl bg-card border-2 border-border/90 shadow-xl overflow-hidden group transition-all duration-300 hover:border-red/40">
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-neutral-100 via-secondary to-neutral-200 dark:from-neutral-900 dark:via-neutral-950 dark:to-black aspect-3/4 max-h-[460px] flex items-end justify-center">
                  {/* Studio Spotlight Glow behind subject */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(179,38,53,0.18),transparent_65%)] dark:bg-[radial-gradient(circle_at_50%_35%,rgba(179,38,53,0.35),transparent_65%)] pointer-events-none"
                  />

                  {/* Subtle Trisula Emblem Aura Watermark */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-1/2 -translate-x-1/2 w-44 h-44 opacity-[0.05] dark:opacity-[0.10] pointer-events-none select-none"
                  >
                    <img
                      src="/Trisula.png"
                      alt=""
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Cutout Candidate Photo */}
                  <img
                    src={portfolioData.photoUrl}
                    alt={portfolioData.name}
                    className="relative z-10 w-full h-full object-contain object-bottom filter contrast-105 brightness-100 group-hover:scale-103 transition-transform duration-500"
                  />

                  {/* Bottom Vignette for Smooth Grounding */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/90 via-background/40 to-transparent z-10 pointer-events-none" />
                </div>

                {/* Floating Glassmorphism Bar (cand-bar) */}
                <div className="absolute bottom-6 left-6 right-6 z-20 p-3 rounded-2xl backdrop-blur-md bg-background/85 border border-border/80 shadow-lg flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/Trisula.png"
                      alt="Trisula Emblem"
                      className="w-8 h-8 object-contain shrink-0"
                    />
                    {/* Vertical Crimson Separator (cand-sep) */}
                    <div className="w-0.5 h-6 bg-red rounded-full shrink-0" />
                    <div>
                      <span className="text-xs font-sans font-bold text-foreground block leading-tight">
                        Undergraduate Student
                      </span>
                      <span className="text-[11px] font-sans text-muted-foreground block">
                        Universitas Gadjah Mada
                      </span>
                    </div>
                  </div>
                  <Badge variant="redSoft" className="shrink-0 text-[10px]">
                    TRPL
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
