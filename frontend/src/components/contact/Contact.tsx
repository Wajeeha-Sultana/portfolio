import { motion } from 'framer-motion'
import { ContactForm } from './ContactForm'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// ── Social links ──────────────────────────────────────────────────────────────

const SOCIAL_LINKS = [
  { label: 'GitHub',   href: 'https://github.com/Wajeeha-Sultana', abbr: 'gh' },
  { label: 'Email',    href: 'mailto:wajeehasultana937@gmail.com', abbr: 'em' },
]

export function Contact() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="contact" aria-label="Contact">
      <div className="container-main">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20">

          {/* Left: heading + context */}
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
            className="flex flex-col gap-6"
          >
            <div>
              <span className="chapter-marker block mb-3">Contact</span>
              <h2 className="font-display text-h1 dark:text-peak text-text-dark font-600 tracking-tight">
                Open to research<br />and engineering<br />opportunities.
              </h2>
            </div>

            <p className="font-body text-body dark:text-white/50 text-text-dark/60 max-w-sm leading-relaxed">
              Research collaboration, graduate admissions, data science roles,
              or questions about the work shown here — all welcome.
            </p>

            {/* Social links */}
            <div className="flex flex-col gap-2 mt-2">
              {SOCIAL_LINKS.map(link => (
                <a
                  key={link.abbr}
                  href={link.href}
                  target={link.abbr !== 'em' ? '_blank' : undefined}
                  rel={link.abbr !== 'em' ? 'noopener noreferrer' : undefined}
                  className="
                    flex items-center gap-3 group w-fit
                    font-body text-small dark:text-white/45 text-text-dark/55
                    dark:hover:text-signal hover:text-signal-dark
                    transition-colors duration-150
                  "
                  aria-label={link.label}
                >
                  <span
                    className="
                      font-mono text-[10px] tracking-widest uppercase
                      dark:text-signal/60 text-signal-dark/60 w-8
                    "
                    aria-hidden="true"
                  >
                    {link.abbr}
                  </span>
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
