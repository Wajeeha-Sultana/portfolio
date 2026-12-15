import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PhysicsEquation } from './PhysicsEquation'
import { useReducedMotion } from '@/hooks/useReducedMotion'

import { chapters as CHAPTERS } from '@/data/profile'

// ── Single chapter ────────────────────────────────────────────────────────────

interface ChapterProps {
  chapter: typeof CHAPTERS[number]
  index: number
  reducedMotion: boolean
}

function Chapter({ chapter, index, reducedMotion }: ChapterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.2'] })
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1])
  const y      = useTransform(scrollYProgress, [0, 1], [40, 0])

  return (
    <motion.div
      ref={ref}
      style={reducedMotion ? {} : { opacity, y }}
      className="grid md:grid-cols-[1fr_2fr] gap-8 md:gap-16 py-16 border-b dark:border-white/5 border-lattice/60 last:border-none"
    >
      {/* Left: index + domain label */}
      <div className="flex md:flex-col gap-4 md:gap-3 items-start">
        <span className="font-mono text-[10px] tracking-widest uppercase dark:text-signal/70 text-signal-dark/70">
          {chapter.domain}
        </span>
        <span
          className="font-display font-300 text-[4rem] leading-none dark:text-white/6 text-black/5 select-none -mt-1 hidden md:block"
          aria-hidden="true"
        >
          {chapter.index}
        </span>
      </div>

      {/* Right: content */}
      <div>
        <h3 className="font-display text-h3 dark:text-peak text-text-dark mb-4 font-500">
          {chapter.headline}
        </h3>
        <p className="font-body text-body dark:text-white/55 text-text-dark/60 mb-6 leading-relaxed max-w-prose">
          {chapter.body}
        </p>
        <PhysicsEquation
          latex={chapter.equation.latex}
          label={chapter.equation.label}
          className="max-w-sm"
        />
      </div>
    </motion.div>
  )
}

// ── About section ─────────────────────────────────────────────────────────────

export function About() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="about" aria-label="About" className="relative">
      <div className="container-main">

        {/* Section header */}
        <div className="mb-16">
          <span className="chapter-marker block mb-3">About</span>
          <h2 className="font-display text-h1 dark:text-peak text-text-dark font-600 tracking-tight max-w-xl">
            A physicist who builds things.
          </h2>
          <p className="font-body text-body dark:text-white/55 text-text-dark/60 mt-4 max-w-lg leading-relaxed">
            Three distinct domains of work — each one feeding the others.
            Scroll to read the story from first principles.
          </p>
        </div>

        {/* Chapters */}
        <div>
          {CHAPTERS.map((chapter, i) => (
            <Chapter key={chapter.index} chapter={chapter} index={i} reducedMotion={reducedMotion} />
          ))}
        </div>

        {/* NAVTTC / Course progression note */}
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          className="mt-12 p-6 dark:bg-void-100 bg-white border dark:border-white/6 border-lattice/50 rounded"
        >
          <span className="font-mono text-xs tracking-widest uppercase dark:text-signal/70 text-signal-dark/70 block mb-3">
            Continuing Education
          </span>
          <p className="font-body text-sm dark:text-white/60 text-text-dark/65 leading-relaxed max-w-prose">
            Completing the <strong className="dark:text-peak text-text-dark font-medium">NAVTTC AI/ML programme</strong> — a structured progression
            from Python fundamentals through object-oriented design to applied machine learning.
            Each stage builds directly on the scientific computing work done in the physics degree.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
