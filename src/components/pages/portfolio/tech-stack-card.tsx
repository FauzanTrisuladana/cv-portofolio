import { portfolioData } from '#/data/portfolio-data'
import { Card } from '#/components/ui/card'
import { TechIcon } from '#/components/shared/tech-icon'

export function TechStackCard() {
  const { techStack } = portfolioData
  const totalCount = techStack.dailyDrivers.length + techStack.otherTools.length

  return (
    <Card id="technologies" className="overflow-hidden p-6 sm:p-8 space-y-7">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border/60">
        <div>
          <span className="text-xs font-sans uppercase font-bold tracking-wider text-muted-foreground block">
            {techStack.title}
          </span>
        </div>
        <span className="text-xs font-sans text-muted-foreground font-medium">
          {totalCount} tools &amp; technologies
        </span>
      </div>

      {/* 1. Core Stack / Daily Drivers */}
      <div className="space-y-3.5">
        <span className="text-[11px] font-sans uppercase font-bold tracking-wider text-muted-foreground block">
          Core Stack / Daily Drivers
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3">
          {techStack.dailyDrivers.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl border border-border/80 bg-card text-foreground shadow-2xs hover:border-red/40 hover:bg-secondary/40 transition-all group cursor-default"
            >
              <TechIcon
                name={item.name}
                className="size-4.5 text-foreground shrink-0 group-hover:scale-110 group-hover:text-red transition-all"
              />
              <span className="text-xs sm:text-sm font-medium font-sans text-foreground truncate">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Other Tools & Ecosystem */}
      <div className="space-y-3.5 pt-2">
        <span className="text-[11px] font-sans uppercase font-bold tracking-wider text-muted-foreground block">
          Other Tools &amp; Ecosystem
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {techStack.otherTools.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-border/80 bg-card text-foreground shadow-2xs hover:border-red/40 hover:bg-secondary/40 transition-all group cursor-default"
            >
              <TechIcon
                name={item.name}
                className="size-4 text-foreground shrink-0 group-hover:scale-110 group-hover:text-red transition-all"
              />
              <span className="text-xs font-medium font-sans text-foreground truncate">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
