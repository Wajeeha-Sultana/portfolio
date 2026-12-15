import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'

const HeroCanvas = lazy(() =>
  import('./HeroCanvas').then(m => ({ default: m.HeroCanvas }))
)

const POSITION_LABELS = ['Physics', 'Materials Science', 'Machine Learning']

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Introduction"
    >
      {/* Background grid */}
      <div className="hero-grid-bg" aria-hidden="true" />

      {/* 3D canvas — lazy loaded */}
      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>

      {/* Vignette to help text read over the canvas */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent dark:opacity-60 opacity-0 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-void/80 via-void/20 to-transparent dark:opacity-100 opacity-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Hero content — left-anchored card */}
      <div className="container-main relative z-10">
        <div className="max-w-xl">

          {/* Eyebrow — monospace domain label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
            className="mb-6"
          >
            <span className="font-mono text-xs tracking-widest uppercase dark:text-signal text-signal-dark opacity-80">
              B.Sc. Physics
            </span>
            <span className="font-mono text-xs tracking-widest uppercase dark:text-white/20 text-black/20 mx-2">
              /
            </span>
            <span className="font-mono text-xs tracking-widest uppercase dark:text-white/40 text-black/40">
              Materials & ML
            </span>
          </motion.div>

          {/* Name — display size */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
            className="font-display text-display font-600 dark:text-peak text-text-dark mb-4 leading-none tracking-tight"
          >
            {/* Replace with your actual name */}
            Your Name
          </motion.h1>

          {/* Specialisation tags — not a tagline, a classification */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.35 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {POSITION_LABELS.map(label => (
              <span key={label} className="tag-chip">{label}</span>
            ))}
          </motion.div>

          {/* One-sentence position statement */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.45 }}
            className="font-body text-base dark:text-text-light/60 text-text-dark/65 mb-10 max-w-md leading-relaxed"
          >
            Synthesising ZnO-SiO₂-TiO₂ nanocomposites in the lab and
            building predictive ML pipelines on the same afternoon.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.55 }}
            className="flex flex-wrap gap-3"
          >
            <a href="#research" className="btn-primary" id="hero-cta-research">
              View Research
            </a>
            <a href="#projects" className="btn-outline" id="hero-cta-projects">
              Explore Projects
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-mono text-xs tracking-widest uppercase dark:text-white/25 text-black/25">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 dark:bg-gradient-to-b dark:from-white/20 dark:to-transparent bg-gradient-to-b from-black/20 to-transparent"
        />
      </motion.div>
    </section>
  )
}
