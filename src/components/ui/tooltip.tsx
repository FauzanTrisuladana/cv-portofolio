import * as React from 'react'
import { cn } from '#/lib/utils'

export interface TooltipProps {
  content: string
  children: React.ReactNode
  side?: 'top' | 'bottom'
  className?: string
}

// Lightweight accessible tooltip for icon-only actions
export function Tooltip({
  content,
  children,
  side = 'top',
  className,
}: TooltipProps) {
  return (
    <span className={cn('relative inline-flex group/tooltip', className)}>
      {children}
      <span
        role="tooltip"
        className={cn(
          'pointer-events-none absolute left-1/2 -translate-x-1/2 z-50 whitespace-nowrap rounded border border-border bg-foreground px-2 py-1 font-mono text-[11px] font-medium text-background opacity-0 shadow-xs transition-opacity duration-150 motion-reduce:transition-none group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100',
          side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
        )}
      >
        {content}
      </span>
    </span>
  )
}
