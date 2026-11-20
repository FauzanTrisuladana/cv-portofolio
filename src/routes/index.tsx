import { createFileRoute } from '@tanstack/react-router'
import { portfolioData } from '#/data/portfolio-data'
import {
  HeroSection,
  QuickInfoSection,
  ExperienceCard,
} from '#/components/pages/portfolio'
import { SectionHeader } from '#/components/shared/section-header'

export const Route = createFileRoute('/')({ component: HomePage })

// Halaman Beranda Utama Portofolio & CV (Gaya Editorial Bersih)
function HomePage() {
  const currentYear = new Date().getFullYear()

  return (
    <div className="space-y-12">
      {/* Profil Header */}
      <HeroSection
        name={portfolioData.name}
        headline={portfolioData.headline}
        location={portfolioData.location}
      />

      {/* Ringkasan Tentang, Pendidikan, Keahlian & Sosial */}
      <QuickInfoSection
        about={portfolioData.about}
        education={portfolioData.education}
        socials={portfolioData.socials}
        skills={portfolioData.skills}
      />

      {/* Daftar Pengalaman & Organisasi */}
      <section>
        <SectionHeader label="Pengalaman-pengalaman" className="mb-6" />
        <div className="grid gap-4">
          {portfolioData.experiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </section>

      {/* Footer Minimalis */}
      <footer className="pt-12 border-t border-border text-center sm:text-left text-xs font-sans text-muted-foreground flex flex-col sm:flex-row justify-between gap-3">
        <p>
          © {currentYear} {portfolioData.name}. All rights reserved.
        </p>
        <p className="font-serif italic text-muted-foreground/80">
          Dirancang dengan TanStack Start &amp; Tailwind CSS
        </p>
      </footer>
    </div>
  )
}
