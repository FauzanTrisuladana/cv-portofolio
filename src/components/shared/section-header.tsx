import * as React from 'react'
import { cn } from '#/lib/utils'

export interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string
}

// Label kategori uppercase dengan huruf renggang (Modern Editorial style)
export function SectionHeader({
  label,
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-3', className)} {...props}>
      <p className="text-xs uppercase tracking-widest text-muted-foreground font-sans font-semibold">
        {label}
      </p>
    </div>
  )
}
