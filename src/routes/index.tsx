import { createFileRoute } from '@tanstack/react-router'
import {
  Hero,
  QuickInfoSection,
  ProjectsSection,
  ExperienceSection,
  TechStackSection,
  AutobiographyCard,
  ContactSection,
} from '#/components/pages/portfolio'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <div className="w-full flex flex-col items-center">
      {/* 1. Hero Introduction */}
      <Hero />

      {/* 2. Quick Info: Personal Statement, Formal Education & Skills */}
      <QuickInfoSection />

      {/* 3. Featured Engineering & System Architecture Projects */}
      <ProjectsSection />

      {/* 4. Experience & Leadership Cards with Institutional Logos */}
      <ExperienceSection />

      {/* 5. Technologies & Tools Board */}
      <TechStackSection />

      {/* 6. Publications & Written Works: Autobiography 'Perjalananku' */}
      <AutobiographyCard />

      {/* 7. Contact & Collaboration Call to Action */}
      <ContactSection />
    </div>
  )
}
