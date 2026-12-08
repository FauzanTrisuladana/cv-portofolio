import { motion, useScroll, useSpring } from 'motion/react'

// 2px reading progress hairline pinned to the bottom of the sticky navbar
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="h-[2px] w-full origin-left bg-red pointer-events-none"
    />
  )
}
