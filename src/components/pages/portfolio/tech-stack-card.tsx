import { AnimatePresence, motion } from 'motion/react'
import { getPortfolioData } from '#/data/portfolio-data'
import { Button } from '#/components/ui/button'
import { Badge } from '#/components/ui/badge'
import { TechIcon } from '#/components/shared/tech-icon'
import { useLocale } from '#/locales'
import { ArrowRight, ChevronUp } from 'lucide-react'

interface TechStackCardProps {
  isExpanded: boolean
  onToggleExpand: () => void
}

// Expandable full 54-tool engineering ecosystem & creative media stack
export function TechStackCard({
  isExpanded,
  onToggleExpand,
}: TechStackCardProps) {
  const { locale, t } = useLocale()
  const { techStack, skills } = getPortfolioData(locale)
  const totalCount = techStack.dailyDrivers.length + techStack.otherTools.length

  return (
    <div id="technologies" className="w-full">
      <Button
        type="button"
        variant="ghost"
        aria-expanded={isExpanded}
        onClick={onToggleExpand}
        className="w-full justify-between rounded-none border-b border-border py-4 px-2 h-auto hover:bg-secondary/50 text-left"
      >
        <span className="font-mono text-xs sm:text-sm text-foreground font-medium whitespace-normal">
          {t.stack.explorePrefix} {totalCount}
          {t.stack.exploreSuffix}
        </span>
        {isExpanded ? (
          <ChevronUp className="size-4 text-red shrink-0" />
        ) : (
          <ArrowRight className="size-4 text-red shrink-0" />
        )}
      </Button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-8 space-y-10">
              {/* 1. Daily Drivers */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-red font-semibold">
                    {t.stack.dailyDriversHeading} (
                    {techStack.dailyDrivers.length})
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {t.stack.primaryToolingLabel}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
                  {techStack.dailyDrivers.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-2 px-3 py-2 rounded border border-border bg-card text-foreground"
                    >
                      <TechIcon
                        name={item.name}
                        className="size-4 text-foreground shrink-0"
                      />
                      <span className="font-mono text-xs truncate">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Other Tools & Ecosystem */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                    {t.stack.extendedEcosystemHeading} (
                    {techStack.otherTools.length})
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
                  {techStack.otherTools.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded border border-border bg-secondary/40 text-foreground"
                    >
                      <TechIcon
                        name={item.name}
                        className="size-3.5 text-muted-foreground shrink-0"
                      />
                      <span className="font-mono text-[11px] truncate">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Domain Competencies & Creative Media Operations */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-border">
                {skills.map((group) => (
                  <div key={group.category} className="space-y-3">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-foreground font-semibold">
                      {group.category}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <Badge key={skill} variant="tech">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
