import { lazy, Suspense } from 'react'
import { useTheme } from '@/hooks/useTheme'
import { NavBar }        from '@/components/layout/NavBar'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { CustomCursor }  from '@/components/layout/CustomCursor'
import { Footer }        from '@/components/layout/Footer'
import { Hero }          from '@/components/hero/Hero'
import { VisitorPing }   from '@/components/contact/VisitorPing'

// Below-fold sections are lazy-loaded
const About    = lazy(() => import('@/components/about/About').then(m => ({ default: m.About })))
const Research = lazy(() => import('@/components/research/Research').then(m => ({ default: m.Research })))
const Projects = lazy(() => import('@/components/projects/Projects').then(m => ({ default: m.Projects })))
const Contact  = lazy(() => import('@/components/contact/Contact').then(m => ({ default: m.Contact })))

// Section loading placeholder
function SectionPlaceholder() {
  return (
    <div className="py-32 flex items-center justify-center">
      <div className="w-px h-12 dark:bg-gradient-to-b dark:from-signal/30 dark:to-transparent bg-gradient-to-b from-signal-dark/20 to-transparent animate-pulse" />
    </div>
  )
}

// Section divider with label
function Divider({ label }: { label: string }) {
  return (
    <div className="container-main flex items-center gap-4 py-0" aria-hidden="true">
      <span className="font-mono text-[10px] tracking-widest uppercase dark:text-white/20 text-black/20 shrink-0">
        {label}
      </span>
      <hr className="section-divider flex-1" />
    </div>
  )
}

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <div className="min-h-screen dark:bg-void bg-diffraction dark:text-peak text-text-dark">
      <VisitorPing />
      <ScrollProgress />
      <CustomCursor />
      <NavBar theme={theme} onToggle={toggle} />

      <main>
        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <Hero />

        {/* ── About ─────────────────────────────────────────────────────── */}
        <Divider label="About" />
        <Suspense fallback={<SectionPlaceholder />}>
          <About />
        </Suspense>

        {/* ── Research ──────────────────────────────────────────────────── */}
        <Divider label="Research" />
        <Suspense fallback={<SectionPlaceholder />}>
          <Research />
        </Suspense>

        {/* ── Projects ──────────────────────────────────────────────────── */}
        <Divider label="Projects" />
        <Suspense fallback={<SectionPlaceholder />}>
          <Projects />
        </Suspense>

        {/* ── Contact ───────────────────────────────────────────────────── */}
        <Divider label="Contact" />
        <Suspense fallback={<SectionPlaceholder />}>
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}
