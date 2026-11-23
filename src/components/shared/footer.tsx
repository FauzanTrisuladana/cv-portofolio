import { portfolioData } from '#/data/portfolio-data'
import { ExternalLink } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative w-full border-t border-border bg-card/70 mt-20 transition-colors overflow-hidden">
      {/* Subtle Nusantara Batik Texture Cover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none opacity-[0.04] dark:opacity-[0.06] bg-foreground"
        style={{
          maskImage: "url('/ornamen-batik-latar.png')",
          WebkitMaskImage: "url('/ornamen-batik-latar.png')",
          maskRepeat: 'repeat',
          WebkitMaskRepeat: 'repeat',
          maskSize: '320px',
          WebkitMaskSize: '320px',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-card/30 to-card/70 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-3">
            <img
              src="/trisula-emblem-logo.png"
              alt="Trisula Emblem"
              className="w-10 h-10 object-contain"
            />
            <div>
              <p className="font-sans font-bold text-foreground">
                {portfolioData.name}
              </p>
              <p className="text-xs text-muted-foreground font-sans">
                {portfolioData.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-sans">
            {portfolioData.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-red transition-colors inline-flex items-center gap-1"
              >
                <span>{social.name}</span>
                <ExternalLink className="size-3" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-sans">
          <p>
            &copy; {currentYear} {portfolioData.name}. All rights reserved.
          </p>
          <p className="text-[11px] text-muted-foreground/80">
            Crafted with TanStack Start.
          </p>
        </div>
      </div>
    </footer>
  )
}
