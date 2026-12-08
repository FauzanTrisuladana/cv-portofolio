import * as React from 'react'
import { motion } from 'motion/react'

interface ScrollRevealProps {
  children: React.ReactNode
  delay?: number
  y?: number
  rootMargin?: string
  className?: string
}

// Bi-directional scroll reveal: appears on scroll down, hides smoothly when scrolling up
export function ScrollReveal({
  children,
  delay = 0,
  y = 24,
  rootMargin = '0px 0px -15% 0px',
  className,
}: ScrollRevealProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = React.useState(true)

  React.useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setIsVisible(true)
      return
    }

    const el = ref.current
    if (!el) return

    let lastIntersecting = false

    const isAtPageBottomAndVisible = () => {
      const rect = el.getBoundingClientRect()
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 24
      return atBottom && rect.top < window.innerHeight
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          lastIntersecting = entry.isIntersecting
          if (entry.isIntersecting || entry.boundingClientRect.top <= 0) {
            setIsVisible(true)
          } else {
            setIsVisible(isAtPageBottomAndVisible())
          }
        }
      },
      {
        rootMargin,
        threshold: 0,
      },
    )

    const handleScroll = () => {
      if (lastIntersecting) return
      const rect = el.getBoundingClientRect()
      if (rect.top <= 0) {
        setIsVisible(true)
      } else {
        setIsVisible(isAtPageBottomAndVisible())
      }
    }

    observer.observe(el)
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [rootMargin])

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        isVisible
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y, scale: 0.985 }
      }
      transition={{
        duration: isVisible ? 0.52 : 0.32,
        delay: isVisible ? delay : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
