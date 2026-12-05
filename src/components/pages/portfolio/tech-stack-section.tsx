import { capabilityPillars } from '#/data/portfolio-data'
import { SectionHeader } from '#/components/shared/section-header'
import { TechIcon } from '#/components/shared/tech-icon'
import { TechStackCard } from './tech-stack-card'

interface TechStackSectionProps {
  isExpanded: boolean
  onToggleExpand: () => void
}

// 4-column structured capability matrix + interactive 54-tool ecosystem accordion
export function TechStackSection({
  isExpanded,
  onToggleExpand,
}: TechStackSectionProps) {
  return (
    <section
      id="stack"
      className="w-full py-16 lg:py-24 border-t border-border"
    >
      <div className="editorial-container space-y-10">
        <SectionHeader
          indexLabel="03 / CAPABILITIES & STACK"
          title="Capabilities & Curated Tech Matrix"
          description="Core engineering pillars across project governance, type-safe interfaces, backend ledgers, and containerized Linux infrastructure."
          metaRight="04 CORE PILLARS"
        />

        {/* 4 Structured Columns with 1px Hairline Dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-border divide-y sm:divide-y-0 sm:divide-x divide-border">
          {capabilityPillars.map((pillar) => (
            <div
              key={pillar.code}
              className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-4"
            >
              <div className="space-y-1">
                <span className="font-mono text-xs text-red font-semibold block">
                  {pillar.code} //
                </span>
                <h3 className="font-sans font-bold text-base text-foreground">
                  {pillar.title}
                </h3>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {pillar.subtitle}
                </p>
              </div>

              <ul className="space-y-2 pt-2 border-t border-border">
                {pillar.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm font-sans text-foreground/90"
                  >
                    <TechIcon
                      name={item}
                      className="size-3.5 text-muted-foreground shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Interactive 54-Tool Ecosystem & Creative Media Stack Accordion */}
        <TechStackCard
          isExpanded={isExpanded}
          onToggleExpand={onToggleExpand}
        />
      </div>
    </section>
  )
}
