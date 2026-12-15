import { useState } from 'react'
import { ProjectCard } from './ProjectCard'
import type { Project } from '@/data/types'
import { projects as staticProjects } from '@/data/projects'

// ── Filter tabs ───────────────────────────────────────────────────────────────

const TABS = [
  { key: 'all',      label: 'All' },
  { key: 'ml',       label: 'Machine Learning' },
  { key: 'applied',  label: 'Applied' },
]

export function Projects() {
  const [activeTab, setActiveTab] = useState<string>('all')

  const filtered = activeTab === 'all'
    ? staticProjects
    : staticProjects.filter(p => p.category === activeTab)

  return (
    <section id="projects" aria-label="Projects">
      <div className="container-main">

        {/* Header */}
        <div className="mb-10">
          <span className="chapter-marker block mb-3">Projects</span>
          <h2 className="font-display text-h1 dark:text-peak text-text-dark font-600 tracking-tight max-w-xl">
            Built things. Some you can try right now.
          </h2>
        </div>

        {/* Filter tabs */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {TABS.map(tab => (
            <button
              key={tab.key}
              id={`tab-${tab.key}`}
              role="tab"
              aria-selected={activeTab === tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`
                px-4 py-1.5 rounded-full text-sm font-display font-medium
                border transition-all duration-150
                ${activeTab === tab.key
                  ? 'dark:bg-signal/10 bg-signal-dark/8 dark:border-signal/30 border-signal-dark/30 dark:text-signal text-signal-dark'
                  : 'dark:border-white/10 border-lattice/50 dark:text-white/50 text-text-dark/55 dark:hover:border-white/20 hover:border-lattice'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          role="tabpanel"
          aria-label={`${TABS.find(t => t.key === activeTab)?.label} projects`}
        >
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
