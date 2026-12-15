import { motion } from 'framer-motion'
import { XRDChart } from './XRDChart'
import { XRDPeakChart } from './XRDPeakChart'
import { ElementalCompositionChart } from './ElementalCompositionChart'
import { ModelPredictionChart } from './ModelPredictionChart'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const CHARACTERISATION_METHODS = [
  { abbr: 'XRD',     full: 'X-Ray Diffraction',       detail: 'Phase identification & crystallite size via Scherrer equation' },
  { abbr: 'UV-Vis',  full: 'UV-Vis Spectroscopy',      detail: 'Optical bandgap via Tauc plot; absorption edge analysis' },
  { abbr: 'SPSS',    full: 'Statistical Analysis',      detail: 'Descriptive stats, ANOVA, and regression on characterisation data' },
  { abbr: 'Origin',  full: 'OriginPro Visualisation',   detail: 'Publication-quality diffractograms and spectroscopy plots' },
]

export function Research() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="research" aria-label="Materials Science Research">
      <div className="container-main">

        {/* Section header */}
        <div className="mb-12">
          <span className="chapter-marker block mb-3">Research</span>
          <h2 className="font-display text-h1 dark:text-peak text-text-dark font-600 tracking-tight max-w-2xl">
            ZnO-SiO₂-TiO₂ ternary nanocomposite synthesis.
          </h2>
          <p className="font-body text-body dark:text-white/55 text-text-dark/60 mt-4 max-w-xl leading-relaxed">
            Hydrothermal synthesis of a ternary metal-oxide nanocomposite.
            Structural and optical characterisation using XRD and UV-Vis spectroscopy.
            The chart below is an interactive reconstruction of the XRD diffractogram
            — hover any peak to see its crystallographic assignment.
          </p>
        </div>

        {/* Main content: 7/5 split on desktop */}
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16 mb-16">

          {/* Left: D3 chart */}
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
          >
            <XRDChart />
          </motion.div>

          {/* Right: characterisation methods */}
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: 0.12 }}
            className="flex flex-col justify-center gap-6"
          >
            <h3 className="font-display text-h3 dark:text-peak text-text-dark font-500 mb-2">
              Characterisation methods
            </h3>

            <div className="flex flex-col gap-4">
              {CHARACTERISATION_METHODS.map((method, i) => (
                <motion.div
                  key={method.abbr}
                  initial={reducedMotion ? {} : { opacity: 0, x: 16 }}
                  whileInView={reducedMotion ? {} : { opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: [0.19, 1, 0.22, 1] }}
                  className="flex gap-4 items-start"
                >
                  <div className="font-mono text-xs dark:text-signal/70 text-signal-dark/70 pt-0.5 w-16 shrink-0 font-500 tracking-wide">
                    {method.abbr}
                  </div>
                  <div>
                    <div className="font-display text-sm dark:text-peak text-text-dark font-500 mb-0.5">
                      {method.full}
                    </div>
                    <div className="font-body text-small dark:text-white/45 text-text-dark/55 leading-relaxed">
                      {method.detail}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Synthesis method tag */}
            <div className="mt-4 pt-4 border-t dark:border-white/6 border-lattice/40">
              <span className="chapter-marker block mb-2">Synthesis Route</span>
              <p className="font-body text-small dark:text-white/50 text-text-dark/55 leading-relaxed">
                Hydrothermal method in Teflon-lined autoclave.
                Precursor stoichiometry varied across the ZnO-SiO₂-TiO₂ ternary composition space.
                Post-synthesis calcination at controlled temperature.
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── Secondary charts row ── */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">

          {/* XRD Peak Bars */}
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            className="flex flex-col gap-4"
          >
            <div>
              <span className="chapter-marker block mb-2">XRD Analysis</span>
              <h3 className="font-display text-h3 dark:text-peak text-text-dark font-500 mb-1">
                Bragg peak intensities
              </h3>
              <p className="font-body text-small dark:text-white/45 text-text-dark/55 leading-relaxed">
                Discrete peak positions and relative intensities for each crystalline phase.
                Identified by comparison with JCPDS reference cards.
              </p>
            </div>
            <XRDPeakChart />
          </motion.div>

          {/* Elemental Composition */}
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            <div>
              <span className="chapter-marker block mb-2">Composition</span>
              <h3 className="font-display text-h3 dark:text-peak text-text-dark font-500 mb-1">
                Oxide molar fractions
              </h3>
              <p className="font-body text-small dark:text-white/45 text-text-dark/55 leading-relaxed">
                Nominal stoichiometric ratio of the three metal-oxide precursors
                used in the hydrothermal synthesis.
              </p>
            </div>
            <ElementalCompositionChart />
          </motion.div>
        </div>

        {/* ── Model prediction chart (full width) ── */}
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
          className="flex flex-col gap-4 mb-4"
        >
          <div>
            <span className="chapter-marker block mb-2">ML · Grade Prediction</span>
            <h3 className="font-display text-h3 dark:text-peak text-text-dark font-500 mb-1">
              Predicted vs actual grades
            </h3>
            <p className="font-body text-small dark:text-white/45 text-text-dark/55 leading-relaxed">
              Random Forest regression trained on 870 student records.
              Points lying on the dashed line represent perfect predictions;
              colour encodes absolute residual magnitude.
            </p>
          </div>
          <ModelPredictionChart />
        </motion.div>

      </div>
    </section>
  )
}
