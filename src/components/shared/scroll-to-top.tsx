import * as React from 'react'
import { ArrowUp } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { ThemeToggle } from './theme-toggle'

export function ScrollToTop() {
  const [isVisible, setIsVisible] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 200px
      if (window.scrollY > 200) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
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
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 p-1.5 rounded-full backdrop-blur-md bg-card/90 border border-border/80 shadow-lg transition-all duration-300 ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ThemeToggle />
      <div className="w-px h-5 bg-border/80" />
      <Button
        variant="candFill"
        size="icon"
        onClick={scrollToTop}
        className="w-9 h-9 rounded-full shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-all"
        title="Scroll to top"
        aria-label="Scroll to top"
      >
        <ArrowUp className="size-4.5 text-white" />
      </Button>
    </div>
  )
}
