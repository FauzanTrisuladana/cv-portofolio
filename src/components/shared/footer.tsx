import { portfolioData } from '#/data/portfolio-data'
import { ExternalLink } from 'lucide-react'

// Minimal editorial footer bar
export function Footer() {
  return (
    <footer className="no-print w-full border-t border-border bg-background py-8 transition-colors">
      <div className="editorial-container flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img
            src="/trisula-emblem-logo.png"
            alt="Trisula Emblem"
            className="w-6 h-6 object-contain shrink-0"
          />
          <p className="font-mono text-xs text-muted-foreground leading-relaxed">
            &copy; 2026 {portfolioData.name} &bull; Sleman, D.I. Yogyakarta
            &bull; Crafted with TanStack Start.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {portfolioData.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-red transition-colors"
            >
              <span>{social.name}</span>
              <ExternalLink className="size-3" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
