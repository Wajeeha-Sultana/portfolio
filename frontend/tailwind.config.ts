import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // ── Core palette ──────────────────────────────────────────────
        void:        '#080C10',   // dark-mode background
        diffraction: '#E8F0FE',   // light-mode background
        lattice:     '#C9D6E8',   // borders, secondary surfaces
        signal:      '#4FACFE',   // THE one accent (UV-Vis spectroscopy blue)
        peak:        '#F5F7FA',   // text-on-dark, card surface

        // ── Dark mode surface layers ──────────────────────────────────
        'void-100':  '#0F1419',   // card surface (1 step up from void)
        'void-200':  '#161D26',   // elevated card
        'void-300':  '#1E2830',   // tooltip, popover

        // ── Light mode accent (signal darkened for readability) ───────
        'signal-dark': '#2D7DD2',

        // ── Text ──────────────────────────────────────────────────────
        'text-dark':  '#0D1117',
        'text-light': '#E8F0FE',
        'text-muted-dark':  '#8899AA',
        'text-muted-light': '#5A6B7A',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body:    ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display': ['clamp(3rem, 7vw, 6rem)', { lineHeight: '1.0', letterSpacing: '-0.03em' }],
        'h1':      ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'h2':      ['clamp(1.375rem, 2.5vw, 2rem)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'h3':      ['clamp(1.125rem, 1.8vw, 1.375rem)', { lineHeight: '1.3' }],
        'body':    ['1rem', { lineHeight: '1.65' }],
        'small':   ['0.875rem', { lineHeight: '1.5' }],
        'data':    ['0.8125rem', { lineHeight: '1.4', fontFamily: '"JetBrains Mono"' }],
      },
      spacing: {
        'section': '8rem',
        'section-sm': '5rem',
      },
      maxWidth: {
        'container': '1280px',
      },
      borderRadius: {
        'card': '2px',
        'pill': '9999px',
      },
      boxShadow: {
        'card-dark':  '0 0 0 1px rgba(201, 214, 232, 0.08), 0 4px 24px rgba(0, 0, 0, 0.4)',
        'card-light': '0 0 0 1px rgba(201, 214, 232, 0.6), 0 4px 24px rgba(45, 125, 210, 0.06)',
        'glow':       '0 0 24px rgba(79, 172, 254, 0.25)',
        'glow-lg':    '0 0 48px rgba(79, 172, 254, 0.18)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'in-out-circ': 'cubic-bezier(0.785, 0.135, 0.15, 0.86)',
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scan-line': {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
      animation: {
        'fade-up':   'fade-up 0.7s cubic-bezier(0.19, 1, 0.22, 1) both',
        'fade-in':   'fade-in 0.5s ease both',
        'scan-line': 'scan-line 8s linear infinite',
      },
      backgroundImage: {
        // Subtle grid pattern for hero background
        'grid-dark':  'linear-gradient(rgba(79, 172, 254, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(79, 172, 254, 0.04) 1px, transparent 1px)',
        'grid-light': 'linear-gradient(rgba(45, 125, 210, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(45, 125, 210, 0.06) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '48px 48px',
      },
    },
  },
  plugins: [],
}

export default config
