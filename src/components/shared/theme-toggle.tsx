import * as React from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { Tooltip } from '#/components/ui/tooltip'
import { useLocale } from '#/locales'

const THEME_CHANGE_EVENT = 'portfolio-theme-change'

export function useTheme() {
  const [theme, setTheme] = React.useState<'light' | 'dark'>('light')

  React.useEffect(() => {
    // 1. Resolve current theme
    const getCurrentTheme = (): 'light' | 'dark' => {
      if (typeof window === 'undefined') return 'light'
      if (document.documentElement.classList.contains('dark')) {
        return 'dark'
      }
      try {
        const saved = localStorage.getItem('theme')
        if (saved === 'dark') return 'dark'
        if (saved === 'light') return 'light'
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
          return 'dark'
        }
      } catch {
        // Ignore localStorage errors
      }
      return 'light'
    }

    const current = getCurrentTheme()
    setTheme(current)
    if (current === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }

    // 2. Listen to custom sync event for instant cross-component synchronization
    const handleCustomChange = (e: Event) => {
      const customEvent = e as CustomEvent<'light' | 'dark' | undefined>
      const detail = customEvent.detail
      if (detail === 'dark' || detail === 'light') {
        setTheme(detail)
      } else {
        setTheme(getCurrentTheme())
      }
    }
    window.addEventListener(THEME_CHANGE_EVENT, handleCustomChange)

    // 3. MutationObserver on documentElement class attribute
    const observer = new MutationObserver(() => {
      const isDark = document.documentElement.classList.contains('dark')
      setTheme(isDark ? 'dark' : 'light')
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    // 4. Storage event across browser tabs
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'theme') {
        const next = e.newValue === 'dark' ? 'dark' : 'light'
        if (next === 'dark') {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
        setTheme(next)
      }
    }
    window.addEventListener('storage', handleStorage)

    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, handleCustomChange)
      window.removeEventListener('storage', handleStorage)
      observer.disconnect()
    }
  }, [])

  const toggleTheme = React.useCallback(
    (event?: React.MouseEvent<HTMLButtonElement>) => {
      const isCurrentlyDark =
        document.documentElement.classList.contains('dark')
      const nextTheme: 'light' | 'dark' = isCurrentlyDark ? 'light' : 'dark'

      const applyTheme = (targetTheme: 'light' | 'dark') => {
        if (targetTheme === 'dark') {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }

        try {
          localStorage.setItem('theme', targetTheme)
        } catch {
          // Ignore
        }

        setTheme(targetTheme)
        window.dispatchEvent(
          new CustomEvent(THEME_CHANGE_EVENT, { detail: targetTheme }),
        )
      }

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const doc = document as Document & {
        startViewTransition?: (callback: () => void) => {
          ready: Promise<void>
          finished: Promise<void>
        }
      }

      if (
        !prefersReducedMotion &&
        typeof doc.startViewTransition === 'function'
      ) {
        let x = window.innerWidth - 36
        let y = 32
        if (event?.currentTarget) {
          const rect = event.currentTarget.getBoundingClientRect()
          if (event.clientX > 0 || event.clientY > 0) {
            x = event.clientX
            y = event.clientY
          } else {
            x = rect.left + rect.width / 2
            y = rect.top + rect.height / 2
          }
        }
        const maxRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y),
        )

        const transition = doc.startViewTransition(() => {
          applyTheme(nextTheme)
        })
        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${maxRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 520,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pseudoElement: '::view-transition-new(root)',
              },
            )
          })
          .catch(() => {})
      } else if (!prefersReducedMotion) {
        document.documentElement.classList.add('theme-transition')
        applyTheme(nextTheme)
        window.setTimeout(() => {
          document.documentElement.classList.remove('theme-transition')
        }, 500)
      } else {
        applyTheme(nextTheme)
      }
    },
    [],
  )

  return { theme, toggleTheme }
}

export function ThemeToggle({
  className,
  tooltipSide = 'bottom',
}: {
  className?: string
  tooltipSide?: 'top' | 'bottom'
}) {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLocale()
  const label = theme === 'light' ? t.theme.switchToDark : t.theme.switchToLight

  return (
    <Tooltip content={label} side={tooltipSide} align="end">
      <Button
        variant="outline"
        size="icon"
        onClick={(e) => toggleTheme(e)}
        className={
          className ??
          'rounded-md w-9 h-9 border-border text-foreground hover:bg-secondary'
        }
        aria-label={label}
      >
        <div className="relative size-4.5 flex items-center justify-center">
          <Sun className="size-4.5 text-amber-400 transition-all duration-300 absolute rotate-90 scale-0 opacity-0 dark:rotate-0 dark:scale-100 dark:opacity-100" />
          <Moon className="size-4.5 text-foreground transition-all duration-300 absolute rotate-0 scale-100 opacity-100 dark:-rotate-90 dark:scale-0 dark:opacity-0" />
        </div>
      </Button>
    </Tooltip>
  )
}
