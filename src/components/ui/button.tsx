import * as React from 'react'
import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'
import { cn } from '#/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-sans font-medium tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer motion-reduce:transition-none',
  {
    variants: {
      variant: {
        default:
          'bg-red text-primary-foreground border border-transparent hover:bg-red-hover',
        destructive:
          'bg-destructive text-destructive-foreground border border-transparent hover:bg-red-hover',
        outline:
          'border border-border bg-card text-foreground hover:bg-secondary hover:border-foreground/25',
        secondary:
          'bg-secondary text-secondary-foreground border border-border hover:bg-secondary/80',
        ghost:
          'text-muted-foreground hover:bg-secondary/70 hover:text-foreground',
        link: 'text-foreground hover:text-red underline-offset-4 hover:underline h-auto px-0 py-0',
        candFill:
          'bg-red text-primary-foreground border border-transparent hover:bg-red-hover',
        candOutline:
          'border border-red/45 text-red bg-transparent hover:bg-red-soft',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-11 px-6 text-sm font-semibold',
        icon: 'h-9 w-9 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
