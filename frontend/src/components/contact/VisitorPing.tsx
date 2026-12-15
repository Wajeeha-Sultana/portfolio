import { useEffect } from 'react'

// Silent visitor ping — fires once on mount, errors silently
export function VisitorPing() {
  useEffect(() => {
    // Ping removed for static site
  }, [])
  return null
}
