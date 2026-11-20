import { SectionHeader } from '#/components/shared/section-header'
import { ThemeToggle } from '#/components/shared/theme-toggle'

export interface HeroSectionProps {
  name: string
  headline: string
  location?: string
}

// Bagian Header Profil Utama (Gaya Editorial Bersih)
export function HeroSection({ name, headline, location }: HeroSectionProps) {
  return (
    <header className="mb-12 pb-8 border-b border-border">
      <div className="flex items-center justify-between mb-3">
        <SectionHeader label="Profil" className="mb-0" />
        <ThemeToggle />
      </div>
      <h1 className="text-3xl md:text-5xl font-bold font-sans tracking-tight text-foreground mb-3">
        {name}
      </h1>
      <p className="text-base md:text-xl text-muted-foreground font-sans leading-relaxed max-w-2xl">
        {headline}
      </p>
      {location && (
        <p className="text-xs md:text-sm text-muted-foreground/80 font-sans mt-2">
          📍 {location}
        </p>
      )}
    </header>
  )
}
