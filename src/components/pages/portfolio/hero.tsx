import { getPortfolioData, getQuickProofItems } from '#/data/portfolio-data'
import { Button } from '#/components/ui/button'
import { ScrollReveal } from '#/components/shared/scroll-reveal'
import { WriteOnText } from '#/components/shared/write-on-text'
import { useLocale } from '#/locales'
import { ArrowDown, ArrowRight, FileText } from 'lucide-react'

// Editorial Hero: asymmetrical 7/5 split with architectural portrait frame & 4-cell proof bar
export function Hero() {
  const { locale, t } = useLocale()
  const data = getPortfolioData(locale)
  const proofItems = getQuickProofItems(locale)

  return (
    <section className="w-full pt-10 pb-0 lg:pt-14">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (7 cols): Editorial Narrative & Actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Mono Availability Eyebrow */}
            <div className="inline-flex items-center gap-2.5">
              <span className="size-2 bg-red shrink-0 animate-editorial-pulse" />
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.08em] text-red font-medium">
                {data.badgeStatus}
              </span>
            </div>

            {/* Display H1 (Write-On) & Editorial Subtitle */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold font-sans tracking-[-0.03em] text-foreground leading-[1.05]">
                <WriteOnText text={data.name} />
              </h1>
              <p className="text-lg sm:text-xl font-sans font-medium text-muted-foreground leading-snug">
                {data.headline} — {t.hero.subtitlePrefix}{' '}
                <span className="font-serif italic text-foreground">
                  {t.hero.subtitleDelivery}
                </span>{' '}
                {t.hero.subtitleAnd}{' '}
                <span className="font-serif italic text-foreground">
                  {t.hero.subtitleArchitecture}
                </span>
                .
              </p>
            </div>

            {/* Concise 3-Line Bio */}
            <p className="text-sm sm:text-base font-sans text-muted-foreground leading-[1.6] max-w-2xl">
              {data.about}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="#projects">
                <Button variant="default" size="lg" className="gap-2">
                  <span>{t.hero.viewFlagshipWork}</span>
                  <ArrowDown className="size-4" />
                </Button>
              </a>

              <a
                href={t.nav.cvHref}
                download={t.nav.cvDownloadName}
                title={t.nav.downloadCvTitle}
              >
                <Button variant="outline" size="lg" className="gap-2">
                  <FileText className="size-4 text-red" />
                  <span>{t.nav.downloadCvFull}</span>
                </Button>
              </a>

              <a href="#memoir">
                <Button
                  variant="link"
                  size="default"
                  className="gap-1.5 px-2 text-sm font-serif italic"
                >
                  <span>{t.hero.readMemoir}</span>
                  <ArrowRight className="size-3.5" />
                </Button>
              </a>
            </div>
          </div>

          {/* Right Column (5 cols): Architectural Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm lg:max-w-none rounded-lg border border-border bg-secondary/40 overflow-hidden group">
              {/* Top Mono Artifact Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-card">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {t.hero.portraitCaption}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-red font-medium">
                  {t.hero.portraitLocation}
                </span>
              </div>

              {/* Architectural Grid Backdrop + Trisula Watermark + Cutout */}
              <div className="relative bg-editorial-grid aspect-4/5 max-h-[430px] w-full flex items-end justify-center overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
                >
                  <img
                    src="/trisula-emblem-logo.png"
                    alt=""
                    className="w-48 h-48 object-contain opacity-[0.06] dark:opacity-[0.10]"
                  />
                </div>

                <img
                  src={data.photoUrl}
                  alt={data.name}
                  className="relative z-10 w-full h-full object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Cell Hairline Quick-Proof Bar */}
        <div className="mt-10 lg:mt-12 border-y border-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
          {proofItems.map((item, idx) => (
            <ScrollReveal
              key={item.label}
              delay={idx * 0.06}
              y={16}
              className="py-4 sm:px-5 first:sm:pl-0 last:sm:pr-0"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block">
                {item.label}
              </span>
              <span className="font-sans text-sm font-semibold text-foreground mt-1 block">
                {item.value}
              </span>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
