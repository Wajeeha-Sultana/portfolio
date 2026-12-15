import { useState, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Project } from '@/types'

const TicTacToe            = lazy(() => import('./TicTacToe').then(m => ({ default: m.TicTacToe })))
const QRGenerator          = lazy(() => import('./QRGenerator').then(m => ({ default: m.QRGenerator })))
const FeatureImportanceChart = lazy(() => import('./FeatureImportanceChart').then(m => ({ default: m.FeatureImportanceChart })))

// ── External link icon ────────────────────────────────────────────────────────
function ExternalLinkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M7 1h4v4M11 1L6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 2H2a1 1 0 00-1 1v7a1 1 0 001 1h7a1 1 0 001-1V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

// ── Category badge colour ─────────────────────────────────────────────────────
const CATEGORY_LABEL: Record<string, string> = {
  research: 'Research',
  ml:       'Machine Learning',
  applied:  'Applied',
}

// ── Widget resolver ───────────────────────────────────────────────────────────
function LiveWidgetArea({ widget }: { widget: string }) {
  return (
    <div className="border-t dark:border-white/6 border-lattice/40 mt-4">
      <Suspense fallback={
        <div className="h-40 flex items-center justify-center font-mono text-xs dark:text-white/25 text-text-dark/30">
          Loading…
        </div>
      }>
        {widget === 'tictactoe'   && <TicTacToe />}
        {widget === 'qrgenerator' && <QRGenerator />}
        {widget === 'grade_chart' && <FeatureImportanceChart />}
      </Suspense>
    </div>
  )
}

// ── Project Card ──────────────────────────────────────────────────────────────

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false)
  const hasWidget = !!project.live_widget

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: index * 0.06 }}
      className={`card flex flex-col ${expanded ? '' : 'cursor-pointer'}`}
      onClick={() => !expanded && hasWidget && setExpanded(true)}
      role={hasWidget && !expanded ? 'button' : undefined}
      tabIndex={hasWidget && !expanded ? 0 : undefined}
      onKeyDown={e => e.key === 'Enter' && !expanded && hasWidget && setExpanded(true)}
      aria-expanded={hasWidget ? expanded : undefined}
      aria-label={hasWidget && !expanded ? `${project.title} — click to open live demo` : undefined}
    >
      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] tracking-widest uppercase dark:text-signal/60 text-signal-dark/60 block mb-1">
              {CATEGORY_LABEL[project.category]}
            </span>
            <h3 className="font-display text-base dark:text-peak text-text-dark font-500 leading-snug">
              {project.title}
            </h3>
          </div>

          {/* Expand / collapse for widgets */}
          {hasWidget && (
            <button
              id={`card-expand-${project.slug}`}
              onClick={e => { e.stopPropagation(); setExpanded(prev => !prev) }}
              aria-label={expanded ? 'Collapse demo' : 'Open live demo'}
              className="
                shrink-0 w-7 h-7 flex items-center justify-center
                rounded border dark:border-white/10 border-lattice/50
                dark:text-white/40 text-text-dark/40
                dark:hover:border-signal/30 hover:border-signal-dark/30
                dark:hover:text-signal hover:text-signal-dark
                transition-all duration-150
              "
            >
              <span className={`font-mono text-base leading-none transition-transform duration-200 ${expanded ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
            </button>
          )}
        </div>

        {/* Description */}
        <p className="font-body text-small dark:text-white/50 text-text-dark/55 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* ML metrics */}
        {project.metrics && (
          <div className="flex flex-wrap gap-2">
            {project.metrics.label && (
              <span className="tag-chip">{project.metrics.label}</span>
            )}
            {project.metrics.accuracy != null && (
              <span className="tag-chip">R² {project.metrics.accuracy}</span>
            )}
            {project.metrics.rmse != null && (
              <span className="tag-chip">RMSE {project.metrics.rmse}</span>
            )}
            {project.metrics.records != null && (
              <span className="tag-chip">{project.metrics.records} records</span>
            )}
          </div>
        )}

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech_tags.map(tag => (
            <span key={tag} className="tag-chip">{tag}</span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 mt-1">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="flex items-center gap-1.5 font-mono text-xs dark:text-white/35 text-text-dark/40 dark:hover:text-signal hover:text-signal-dark transition-colors"
              aria-label={`GitHub repository for ${project.title}`}
            >
              GitHub <ExternalLinkIcon />
            </a>
          )}
          {project.demo_url && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="flex items-center gap-1.5 font-mono text-xs dark:text-white/35 text-text-dark/40 dark:hover:text-signal hover:text-signal-dark transition-colors"
              aria-label={`Live demo for ${project.title}`}
            >
              Demo <ExternalLinkIcon />
            </a>
          )}
          {hasWidget && !expanded && (
            <span className="font-mono text-xs dark:text-signal/50 text-signal-dark/50 ml-auto">
              click to try
            </span>
          )}
        </div>
      </div>

      {/* Inline widget area */}
      <AnimatePresence>
        {expanded && project.live_widget && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
            className="overflow-hidden"
          >
            <LiveWidgetArea widget={project.live_widget} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}
