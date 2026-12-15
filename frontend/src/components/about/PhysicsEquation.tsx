import { useEffect, useRef } from 'react'

interface PhysicsEquationProps {
  latex: string
  label?: string
  className?: string
}

// Renders a KaTeX equation. KaTeX CSS is loaded in index.html via CDN.
// Using the global window.katex object (loaded from CDN) rather than npm
// to keep the main bundle lighter.

declare global {
  interface Window {
    katex?: {
      renderToString: (
        latex: string,
        options?: { throwOnError?: boolean; displayMode?: boolean }
      ) => string
    }
  }
}

export function PhysicsEquation({ latex, label, className = '' }: PhysicsEquationProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    // Try window.katex (CDN) first, then fall back to showing raw LaTeX
    if (window.katex) {
      ref.current.innerHTML = window.katex.renderToString(latex, {
        throwOnError: false,
        displayMode: true,
      })
    } else {
      // Graceful fallback: show the LaTeX source in monospace
      ref.current.textContent = latex
    }
  }, [latex])

  return (
    <figure className={`my-4 ${className}`} aria-label={label ?? `Equation: ${latex}`}>
      <div
        ref={ref}
        className="katex-display overflow-x-auto dark:text-peak/80 text-text-dark/70"
      />
      {label && (
        <figcaption className="font-mono text-xs text-center dark:text-white/30 text-black/30 mt-1 tracking-wide">
          {label}
        </figcaption>
      )}
    </figure>
  )
}
