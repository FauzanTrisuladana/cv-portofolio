import { createFileRoute } from '@tanstack/react-router'
import {
  HeroCandidate,
  QuickInfoSection,
  AutobiographyCard,
  ExperienceSection,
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

      {/* 3. Experience & Leadership Cards with Institutional Logos */}
      <ExperienceSection />

      {/* 4. Publications & Written Works: Autobiography 'Perjalananku' */}
      <AutobiographyCard />

      {/* 5. Contact & Collaboration Call to Action */}
      <ContactSection />
    </div>
  )
}
