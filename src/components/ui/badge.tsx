import * as React from 'react'
import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'
import { cn } from '#/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center justify-center font-sans text-xs font-medium rounded-full px-2.5 py-0.5 transition-colors whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        outline: 'border border-border text-muted-foreground bg-transparent',
        ghost: 'bg-transparent text-foreground hover:bg-muted',
      },
      size: {
        sm: 'h-5 text-[11px] px-2',
        md: 'h-6 text-xs px-2.5',
      },
    },
    defaultVariants: {
      variant: 'secondary',
      size: 'md',
    },
  },
)

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean
  dotColor?: string
}

export function Badge({
  className,
  variant,
  size,
  dot = false,
  dotColor = 'bg-emerald-500',
  children,
  ...props
}: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot && (
        <span
          className={cn('mr-1.5 size-1.5 shrink-0 rounded-full', dotColor)}
          aria-hidden="true"
        />
      )}
      {children}
    </div>
  )
}
