import { cn } from '#/lib/utils'

interface SectionHeaderProps {
  indexLabel?: string
  tag?: string
  title: string
  description?: string
  metaRight?: string
  className?: string
}

// Swiss monograph section header with mono index and editorial heading
export function SectionHeader({
  indexLabel,
  tag,
  title,
  description,
  metaRight,
  className,
}: SectionHeaderProps) {
  const label = indexLabel ?? tag

  return (
    <div
      className={cn(
        'flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border',
        className,
      )}
    >
      <div className="space-y-2 max-w-2xl">
        {label && (
          <div className="inline-flex items-center gap-2">
            <span className="size-1.5 bg-red shrink-0" />
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-red font-medium">
              {label}
            </span>
          </div>
        )}
        <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-sans tracking-[-0.02em] text-foreground leading-[1.12]">
          {title}
        </h2>
        {description && (
          <p className="text-sm sm:text-base text-muted-foreground font-sans leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {metaRight && (
        <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground shrink-0">
          {metaRight}
        </span>
      )}
    </div>
  )
}
