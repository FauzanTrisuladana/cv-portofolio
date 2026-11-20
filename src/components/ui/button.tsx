import * as React from 'react'
import { cn } from '#/lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export function getButtonClasses({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
} = {}) {
  const sizeClasses =
    size === 'sm'
      ? 'h-8 px-3.5 text-xs gap-1.5'
      : 'h-10 px-5 text-sm gap-2'

  let variantClasses = ''
  switch (variant) {
    case 'primary':
      variantClasses =
        'bg-primary text-primary-foreground hover:bg-primary/90 shadow-none'
      break
    case 'secondary':
      variantClasses =
        'bg-secondary text-secondary-foreground hover:bg-secondary/80'
      break
    case 'outline':
      variantClasses =
        'border border-border bg-background hover:bg-muted text-foreground'
      break
    case 'ghost':
      variantClasses = 'bg-transparent text-foreground hover:bg-muted'
      break
  }

  return cn(
    'inline-flex items-center justify-center font-sans font-medium rounded-full transition-colors select-none cursor-pointer outline-none shrink-0 whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]',
    sizeClasses,
    variantClasses,
    className,
  )
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        className={getButtonClasses({ variant, size, className })}
        {...props}
      >
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        {children}
        {rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    )
  },
)

Button.displayName = 'Button'
