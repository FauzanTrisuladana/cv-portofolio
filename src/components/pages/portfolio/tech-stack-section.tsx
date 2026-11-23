import { TechStackCard } from './tech-stack-card'
import { SectionHeader } from '#/components/shared/section-header'

export function TechStackSection() {
  return (
    <section
      id="technologies"
      className="w-full py-16 border-t border-border/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeader
          tag="Engineering Stack &amp; Toolkit"
          title="Technologies, Frameworks &amp; Systems"
          description="A comprehensive inventory of daily drivers, backend frameworks, database architectures, and developer ecosystems."
        />
        <TechStackCard />
      </div>
    </section>
  )
}
