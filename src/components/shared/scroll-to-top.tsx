import * as React from 'react'
import { ArrowUp } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { Tooltip } from '#/components/ui/tooltip'
import { useLocale } from '#/locales'
import { ThemeToggle } from './theme-toggle'

// Floating quick utility bar visible after scrolling
export function ScrollToTop() {
  const [isVisible, setIsVisible] = React.useState(false)
  const { t } = useLocale()

  React.useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 240)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <div
      className={`no-print fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-1.5 p-1.5 rounded-md bg-card/95 backdrop-blur-md border border-border shadow-xs transition-all duration-200 motion-reduce:transition-none ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ThemeToggle tooltipSide="top" />
      <div className="w-px h-5 bg-border" />
      <Tooltip content={t.scrollToTop.label} side="top" align="end">
        <Button
          variant="default"
          size="icon"
          onClick={scrollToTop}
          className="w-9 h-9 rounded-md"
          aria-label={t.scrollToTop.label}
        >
          <ArrowUp className="size-4" />
        </Button>
      </Tooltip>
    </div>
  )
}
