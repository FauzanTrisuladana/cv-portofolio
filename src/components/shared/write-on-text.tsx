import * as React from 'react'
import { motion } from 'motion/react'
import { cn } from '#/lib/utils'

interface WriteOnTextProps {
  text: string
  className?: string
  showUnderline?: boolean
}

const WRITE_MS_PER_CHAR = 55
const HOLD_FULL_MS = 2400
const ERASE_MS_PER_CHAR = 28
const HOLD_EMPTY_MS = 450

// Zero-CLS, SSR-safe looping write-on/erase text animation with crimson pen caret
export function WriteOnText({
  text,
  className,
  showUnderline = true,
}: WriteOnTextProps) {
  const [visibleChars, setVisibleChars] = React.useState<number>(text.length)
  const [showCaret, setShowCaret] = React.useState<boolean>(false)
  const [isFull, setIsFull] = React.useState<boolean>(true)

  React.useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleChars(text.length)
      setShowCaret(false)
      setIsFull(true)
      return
    }

    let cancelled = false
    let rafId = 0
    let timerId: number | undefined
    const total = text.length

    if (total === 0) {
      setVisibleChars(0)
      setShowCaret(false)
      setIsFull(false)
      return
    }

    setVisibleChars(0)
    setShowCaret(true)
    setIsFull(false)

    const runPhase = (
      from: number,
      to: number,
      msPerChar: number,
      onDone: () => void,
    ) => {
      const duration = Math.max(200, Math.abs(to - from) * msPerChar)
      let startTime: number | null = null

      const step = (timestamp: number) => {
        if (cancelled) return
        if (startTime === null) startTime = timestamp
        const elapsed = timestamp - startTime
        const progress = Math.min(1, elapsed / duration)
        const nextCount = Math.round(from + (to - from) * progress)
        setVisibleChars(nextCount)

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step)
        } else {
          onDone()
        }
      }

      rafId = window.requestAnimationFrame(step)
    }

    const startCycle = () => {
      if (cancelled) return
      setIsFull(false)
      runPhase(0, total, WRITE_MS_PER_CHAR, () => {
        if (cancelled) return
        setIsFull(true)
        timerId = window.setTimeout(() => {
          if (cancelled) return
          setIsFull(false)
          runPhase(total, 0, ERASE_MS_PER_CHAR, () => {
            if (cancelled) return
            timerId = window.setTimeout(startCycle, HOLD_EMPTY_MS)
          })
        }, HOLD_FULL_MS)
      })
    }

    startCycle()

    return () => {
      cancelled = true
      window.cancelAnimationFrame(rafId)
      if (timerId !== undefined) window.clearTimeout(timerId)
    }
  }, [text])

  return (
    <span className={cn('relative inline-block w-full', className)}>
      <span className="sr-only">{text}</span>
      {/* Layout-reserving invisible text prevents CLS during write-on */}
      <span aria-hidden="true" className="invisible select-none block">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0 block">
        {text.slice(0, visibleChars)}
        {showCaret && (
          <span
            className={cn(
              'inline-block w-[2.5px] h-[0.86em] bg-red align-[-0.08em] ml-1 animate-editorial-caret',
            )}
          />
        )}
      </span>
      {showUnderline && (
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: isFull ? 1 : 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 block h-[2px] w-20 origin-left bg-red"
        />
      )}
    </span>
  )
}
