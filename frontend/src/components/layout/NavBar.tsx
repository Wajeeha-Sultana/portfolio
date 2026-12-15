import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ThemeToggle } from './ThemeToggle'

interface NavBarProps {
  theme: 'dark' | 'light'
  onToggle: () => void
}

const NAV_LINKS = [
  { label: 'Research',  href: '#research'  },
  { label: 'Projects',  href: '#projects'  },
  { label: 'About',     href: '#about'     },
  { label: 'Contact',   href: '#contact'   },
]

export function NavBar({ theme, onToggle }: NavBarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 flex justify-center pt-4 px-4">
        <nav
          className={`nav-pill flex items-center gap-2 px-4 py-2 transition-all duration-300 ${scrolled ? 'scrolled' : ''}`}
          aria-label="Main navigation"
        >
          {/* Logo / site name */}
          <a
            href="#hero"
            className="font-mono text-xs tracking-widest uppercase opacity-70 hover:opacity-100 transition-opacity mr-2 dark:text-text-light text-text-dark"
            aria-label="Go to top"
          >
            phys://
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="
                  px-3 py-1.5 rounded-full text-sm font-display font-medium
                  dark:text-text-light/70 text-text-dark/70
                  dark:hover:text-signal hover:text-signal-dark
                  hover:bg-signal/5 transition-all duration-150
                "
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block w-px h-4 dark:bg-white/10 bg-lattice mx-1" aria-hidden="true" />

          <ThemeToggle theme={theme} onToggle={onToggle} />

          {/* Mobile hamburger */}
          <button
            id="mobile-menu-toggle"
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1 ml-1"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className={`block w-4 h-px dark:bg-peak bg-text-dark transition-transform duration-200 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`block w-4 h-px dark:bg-peak bg-text-dark transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-4 h-px dark:bg-peak bg-text-dark transition-transform duration-200 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="
              fixed inset-x-4 top-20 z-40
              dark:bg-void-100 bg-white
              border dark:border-white/8 border-lattice
              rounded p-4 flex flex-col gap-1
              shadow-xl
            "
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="
                  px-3 py-3 rounded text-base font-display font-medium
                  dark:text-text-light/80 text-text-dark/80
                  dark:hover:text-signal hover:text-signal-dark
                  dark:hover:bg-signal/5 hover:bg-signal-dark/5
                  transition-all duration-150
                "
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
