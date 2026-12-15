import { useEffect } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'

export function useScrollProgress() {
  const progress = useMotionValue(0)
  const smoothProgress = useSpring(progress, { stiffness: 200, damping: 30 })

  useEffect(() => {
    function onScroll() {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement
      const total = scrollHeight - clientHeight
      if (total > 0) progress.set(scrollTop / total)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [progress])

  return smoothProgress
}
