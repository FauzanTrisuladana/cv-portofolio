import { createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  Hero,
  ProjectsSection,
  ExperienceSection,
  TechStackSection,
  QuickInfoSection,
  ContactSection,
} from '#/components/pages/portfolio'
import type { ExperienceTab } from '#/components/pages/portfolio/experience-card'

interface HomeSearch {
  tab?: ExperienceTab
  ecosystem?: boolean
}

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): HomeSearch => {
    const rawTab = search.tab
    const tab: ExperienceTab | undefined =
      rawTab === 'leadership' || rawTab === 'creative' || rawTab === 'all'
        ? rawTab
        : undefined
    const ecosystem =
      search.ecosystem === true || search.ecosystem === 'true'
        ? true
        : undefined
    return {
      ...(tab ? { tab } : {}),
      ...(ecosystem ? { ecosystem } : {}),
    }
  },
  component: HomePage,
})

function HomePage() {
  const navigate = useNavigate()
  const search = Route.useSearch()
  const activeTab: ExperienceTab = search.tab ?? 'leadership'
  const isEcosystemExpanded = Boolean(search.ecosystem)

  const handleTabChange = (nextTab: ExperienceTab) => {
    navigate({
      to: '/',
      search: (prev) => ({
        ...prev,
        tab: nextTab === 'leadership' ? undefined : nextTab,
      }),
      replace: true,
      resetScroll: false,
    })
  }

  const handleToggleEcosystem = () => {
    navigate({
      to: '/',
      search: (prev) => ({
        ...prev,
        ecosystem: prev.ecosystem ? undefined : true,
      }),
      replace: true,
      resetScroll: false,
    })
  }

  return (
    <div className="w-full flex flex-col">
      {/* Hero */}
      <Hero />

      {/* 01 / Selected Engineering & Delivery */}
      <ProjectsSection />

      {/* 02 / Experience & Leadership */}
      <ExperienceSection activeTab={activeTab} onTabChange={handleTabChange} />

      {/* 03 / Capabilities & Curated Tech Matrix */}
      <TechStackSection
        isExpanded={isEcosystemExpanded}
        onToggleExpand={handleToggleEcosystem}
      />

      {/* 04 / Education, Honors & Beyond Engineering */}
      <QuickInfoSection />

      {/* 05 / Contact CTA */}
      <ContactSection />
    </div>
  )
}
