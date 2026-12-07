import * as React from 'react'
import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'
import { cn } from '#/lib/utils'
import { useLocale } from '#/locales'

const badgeVariants = cva(
  'inline-flex items-center justify-center gap-1.5 rounded border px-2 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 motion-reduce:transition-none',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary text-primary-foreground hover:bg-red-hover',
        secondary:
          'border-border bg-secondary text-secondary-foreground hover:bg-secondary/80',
        destructive:
          'border-transparent bg-destructive text-destructive-foreground hover:bg-red-hover',
        outline: 'border-border bg-transparent text-muted-foreground',
        redSoft:
          'border-red/25 bg-red-soft text-red-soft-foreground dark:border-red/35',
        pill: 'border-border bg-card text-foreground',
        tech: 'border-border bg-secondary/60 text-foreground font-mono text-[11px] font-normal',
        mono: 'border-border bg-transparent text-muted-foreground font-mono text-[11px] uppercase tracking-wider',
        statusLive:
          'border-status-live-border bg-status-live-bg text-status-live-fg font-mono text-[11px] uppercase tracking-wider',
        statusDev:
          'border-status-dev-border bg-status-dev-bg text-status-dev-fg font-mono text-[11px] uppercase tracking-wider',
        statusCompleted:
          'border-status-done-border bg-status-done-bg text-status-done-fg font-mono text-[11px] uppercase tracking-wider',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export function ProjectStatusBadge({
  status,
  className,
}: {
  status?: 'Live' | 'Development' | 'Completed'
  className?: string
}) {
  const { t } = useLocale()

  if (status === 'Live') {
    return (
      <Badge variant="statusLive" className={className}>
        <span className="size-1.5 rounded-xs bg-status-live-dot shrink-0" />
        <span>{t.status.live}</span>
      </Badge>
    )
  }

  if (status === 'Development') {
    return (
      <Badge variant="statusDev" className={className}>
        <span className="size-1.5 rounded-xs bg-status-dev-dot shrink-0" />
        <span>{t.status.development}</span>
      </Badge>
    )
  }

  return (
    <Badge variant="statusCompleted" className={className}>
      <span className="size-1.5 rounded-xs bg-status-done-dot shrink-0" />
      <span>{t.status.completed}</span>
    </Badge>
  )
}

export { Badge, badgeVariants }
