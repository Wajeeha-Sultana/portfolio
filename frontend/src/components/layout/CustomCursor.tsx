import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function CustomCursor() {
  const reducedMotion = useReducedMotion()
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const dotX = useSpring(cursorX, { stiffness: 800, damping: 40 })
  const dotY = useSpring(cursorY, { stiffness: 800, damping: 40 })
  const ringX = useSpring(cursorX, { stiffness: 120, damping: 22 })
  const ringY = useSpring(cursorY, { stiffness: 120, damping: 22 })
  const isHover = useRef(false)
  const ringScale = useSpring(1, { stiffness: 300, damping: 25 })

  useEffect(() => {
    if (reducedMotion) return

    function onMove(e: MouseEvent) {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }

    function onEnterInteractive() {
      isHover.current = true
      ringScale.set(1.8)
    }

    function onLeaveInteractive() {
      isHover.current = false
      ringScale.set(1)
    }

    window.addEventListener('mousemove', onMove)

    const interactives = document.querySelectorAll<HTMLElement>(
      'a, button, [role="button"], .card, input, textarea'
    )
    interactives.forEach(el => {
      el.addEventListener('mouseenter', onEnterInteractive)
      el.addEventListener('mouseleave', onLeaveInteractive)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', onEnterInteractive)
        el.removeEventListener('mouseleave', onLeaveInteractive)
      })
    }
  }, [reducedMotion, cursorX, cursorY, ringScale])

  // Only render on devices with a fine pointer (mouse)
  if (reducedMotion || typeof window === 'undefined') return null
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  if (!supportsHover) return null

  return (
    <>
      {/* Inner dot — fast follow */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        aria-hidden="true"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-signal dark:bg-signal" />
      </motion.div>

      {/* Outer ring — lagged follow */}
      <motion.div
        className="fixed top-0 left-0 z-[9997] pointer-events-none"
        style={{
          x: ringX,
          y: ringY,
          scale: ringScale,
          translateX: '-50%',
          translateY: '-50%',
        }}
        aria-hidden="true"
      >
        <div className="w-8 h-8 rounded-full border border-signal/40 dark:border-signal/40 border-signal-dark/40" />
      </motion.div>
    </>
  )
}
