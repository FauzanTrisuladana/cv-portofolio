import { createFileRoute } from '@tanstack/react-router'
import {
  HeroCandidate,
  QuickInfoSection,
  AutobiographyCard,
  ExperienceSection,
  MediaShowcase,
  ContactSection,
} from '#/components/pages/portfolio'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <div className="w-full flex flex-col items-center">
      {/* 1. Hero Introduction Candidate Frame */}
      <HeroCandidate />

      {/* 2. Quick Info: Personal Statement, Formal Education & Skills */}
      <QuickInfoSection />

      {/* 3. Featured Literature: Autobiography 'Perjalananku' */}
      <AutobiographyCard />

      {/* 4. Experience & Leadership Cards with Institutional Logos */}
      <ExperienceSection />

      {/* 5. Creative Media: Branding, Landscape Art & Photography */}
      <MediaShowcase />

      {/* 6. Contact & Collaboration Call to Action */}
      <ContactSection />
    </div>
  )
}
