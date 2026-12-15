interface ThemeToggleProps {
  theme: 'dark' | 'light'
  onToggle: () => void
}

// SVG icons: geometric sun (light) and crystal/lattice (dark) — no emojis
function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
      <line x1="8" y1="1" x2="8" y2="3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="8" y1="13" x2="8" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="1" y1="8" x2="3" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="13" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="2.93" y1="2.93" x2="4.34" y2="4.34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="11.66" y1="11.66" x2="13.07" y2="13.07" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="13.07" y1="2.93" x2="11.66" y2="4.34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="4.34" y1="11.66" x2="2.93" y2="13.07" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function CrystalIcon() {
  // Hexagonal lattice unit cell — referencing the crystallography subject matter
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <polygon
        points="8,1 14,4.5 14,11.5 8,15 2,11.5 2,4.5"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="none"
      />
      <line x1="8" y1="1" x2="8" y2="15" stroke="currentColor" strokeWidth="1.3" opacity="0.5" />
      <line x1="2" y1="4.5" x2="14" y2="11.5" stroke="currentColor" strokeWidth="1.3" opacity="0.5" />
      <line x1="14" y1="4.5" x2="2" y2="11.5" stroke="currentColor" strokeWidth="1.3" opacity="0.5" />
    </svg>
  )
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      id="theme-toggle"
      onClick={onToggle}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="
        flex items-center gap-1.5 px-3 py-1.5
        rounded-full border text-sm font-display font-medium
        transition-all duration-200
        dark:border-white/10 border-lattice
        dark:text-text-light/70 text-text-dark/70
        dark:hover:border-signal/30 hover:border-signal-dark/30
        dark:hover:text-signal hover:text-signal-dark
        dark:hover:bg-signal/5 hover:bg-signal-dark/5
        focus-visible:outline-signal
      "
    >
      {theme === 'dark' ? <SunIcon /> : <CrystalIcon />}
      <span className="hidden sm:inline text-xs tracking-wide">
        {theme === 'dark' ? 'Light' : 'Dark'}
      </span>
    </button>
  )
}
