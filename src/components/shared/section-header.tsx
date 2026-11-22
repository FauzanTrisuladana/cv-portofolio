import { cn } from '#/lib/utils'

interface SectionHeaderProps {
  tag: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  tag,
  title,
  description,
  align = 'left',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'space-y-2 mb-8',
        align === 'center' ? 'text-center max-w-2xl mx-auto' : 'text-left',
        className,
      )}
    >
      <div
        className={cn(
          'inline-flex items-center gap-2',
          align === 'center' ? 'justify-center' : 'justify-start',
        )}
      >
        <span className="w-2 h-2 rounded-full bg-red animate-pulse" />
        <span className="text-xs uppercase font-sans font-semibold tracking-widest text-red">
          {tag}
        </span>
      </div>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-sans tracking-tight text-foreground">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-muted-foreground font-sans leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}
