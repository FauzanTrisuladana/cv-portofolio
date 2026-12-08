import * as React from 'react'
import { cn } from '#/lib/utils'

export interface TooltipProps {
  content: string
  children: React.ReactNode
  side?: 'top' | 'bottom'
  align?: 'center' | 'end'
  className?: string
}

// Lightweight accessible tooltip for icon-only actions
export function Tooltip({
  content,
  children,
  side = 'top',
  align = 'center',
  className,
}: TooltipProps) {
  return (
    <span className={cn('relative inline-flex group/tooltip', className)}>
      {children}
      <span
        role="tooltip"
        className={cn(
          'pointer-events-none absolute z-50 hidden whitespace-nowrap rounded border border-border bg-foreground px-2 py-1 font-mono text-[11px] font-medium text-background shadow-xs md:group-hover/tooltip:block md:group-focus-within/tooltip:block',
          align === 'end' ? 'right-0' : 'left-1/2 -translate-x-1/2',
          side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
        )}
      >
        {content}
      </span>
    </span>
  )
}
