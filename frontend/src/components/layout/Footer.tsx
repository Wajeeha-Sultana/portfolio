export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t dark:border-white/5 border-lattice/40 py-8">
      <div className="container-main flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <span className="font-mono text-xs dark:text-white/25 text-text-dark/30 tracking-wide">
          phys:// · Physics · Materials Science · Machine Learning
        </span>
        <span className="font-mono text-xs dark:text-white/20 text-text-dark/25 tracking-wide">
          {year}
        </span>
      </div>
    </footer>
  )
}
