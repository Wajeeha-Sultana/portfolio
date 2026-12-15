import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { buildXRDPattern, xrdPeaks as peaks, type XRDPeak } from '@/data/research'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// ── XRD Chart component ────────────────────────────────────────────────────────
// Interactive D3 chart: ZnO-SiO₂-TiO₂ ternary nanocomposite XRD pattern.
//
// Interactions:
//   - Hover peak → tooltip showing phase, hkl, d-spacing
//   - Click phase legend → toggle phase peaks on/off
//   - The chart animates in when it enters the viewport
//   - SVG export button

interface Tooltip {
  x: number
  y: number
  peak: XRDPeak
}

const PHASE_COLORS: Record<string, string> = {
  ZnO:  '#4FACFE',   // signal blue
  TiO2: '#A8D8EA',   // lighter cyan
  SiO2: '#C9D6E8',   // lattice muted
}

const PHASE_LABELS: Record<string, string> = {
  ZnO:  'ZnO (Wurtzite)',
  TiO2: 'TiO₂ (Anatase)',
  SiO2: 'SiO₂ (Amorphous)',
}

export function XRDChart() {
  const svgRef    = useRef<SVGSVGElement>(null)
  const wrapRef   = useRef<HTMLDivElement>(null)
  const [tooltip, setTooltip] = useState<Tooltip | null>(null)
  const [hidden, setHidden]   = useState<Set<string>>(new Set())
  const reducedMotion         = useReducedMotion()
  const data = buildXRDPattern()

  useEffect(() => {
    if (!svgRef.current || !wrapRef.current) return

    const wrapper   = wrapRef.current
    const totalW    = wrapper.clientWidth
    const margin    = { top: 24, right: 24, bottom: 52, left: 54 }
    const width     = totalW  - margin.left - margin.right
    const height    = 300     - margin.top  - margin.bottom

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()
    svg
      .attr('width',  totalW)
      .attr('height', 300)
      .attr('viewBox', `0 0 ${totalW} 300`)
      .attr('aria-label', 'XRD pattern of ZnO-SiO₂-TiO₂ nanocomposite')
      .attr('role', 'img')

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)

    // ── Scales ─────────────────────────────────────────────────────────────────
    const xScale = d3.scaleLinear().domain([10, 80]).range([0, width])
    const yScale = d3.scaleLinear().domain([0, 115]).range([height, 0])

    // ── Grid ───────────────────────────────────────────────────────────────────
    g.append('g')
      .attr('class', 'grid')
      .attr('transform', `translate(0,${height})`)
      .call(
        d3.axisBottom(xScale)
          .ticks(7)
          .tickSize(-height)
          .tickFormat(() => '')
      )
      .select('.domain').remove()

    g.append('g')
      .attr('class', 'grid')
      .call(
        d3.axisLeft(yScale)
          .ticks(5)
          .tickSize(-width)
          .tickFormat(() => '')
      )
      .select('.domain').remove()

    // ── Axes ───────────────────────────────────────────────────────────────────
    g.append('g')
      .attr('class', 'axis')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale).ticks(7).tickFormat(d => `${d}°`))

    g.append('g')
      .attr('class', 'axis')
      .call(d3.axisLeft(yScale).ticks(5))

    // Axis labels
    g.append('text')
      .attr('x', width / 2)
      .attr('y', height + 42)
      .attr('text-anchor', 'middle')
      .attr('class', 'axis-label')
      .style('font-family', 'JetBrains Mono, monospace')
      .style('font-size', '11px')
      .style('fill', 'currentColor')
      .style('opacity', '0.5')
      .text('2θ (degrees)')

    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -(height / 2))
      .attr('y', -40)
      .attr('text-anchor', 'middle')
      .attr('class', 'axis-label')
      .style('font-family', 'JetBrains Mono, monospace')
      .style('font-size', '11px')
      .style('fill', 'currentColor')
      .style('opacity', '0.5')
      .text('Intensity (a.u.)')

    // ── Line path ──────────────────────────────────────────────────────────────
    const line = d3.line<{ twoTheta: number; intensity: number }>()
      .x(d => xScale(d.twoTheta))
      .y(d => yScale(d.intensity))
      .curve(d3.curveCatmullRom.alpha(0.5))

    const path = g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#4FACFE')
      .attr('stroke-width', 1.5)
      .attr('d', line)

    // Animate path draw
    if (!reducedMotion) {
      const totalLength = (path.node() as SVGPathElement).getTotalLength()
      path
        .attr('stroke-dasharray', `${totalLength} ${totalLength}`)
        .attr('stroke-dashoffset', totalLength)
        .transition()
        .duration(1800)
        .ease(d3.easeCubicInOut)
        .attr('stroke-dashoffset', 0)
    }

    // ── Area fill (subtle) ─────────────────────────────────────────────────────
    const area = d3.area<{ twoTheta: number; intensity: number }>()
      .x(d => xScale(d.twoTheta))
      .y0(height)
      .y1(d => yScale(d.intensity))
      .curve(d3.curveCatmullRom.alpha(0.5))

    g.append('path')
      .datum(data)
      .attr('fill', 'url(#xrd-gradient)')
      .attr('d', area)
      .attr('opacity', 0.12)

    // Gradient definition
    const defs = svg.append('defs')
    const grad = defs.append('linearGradient')
      .attr('id', 'xrd-gradient')
      .attr('gradientUnits', 'userSpaceOnUse')
      .attr('x1', 0).attr('y1', margin.top)
      .attr('x2', 0).attr('y2', 300 - margin.bottom)
    grad.append('stop').attr('offset', '0%').attr('stop-color', '#4FACFE')
    grad.append('stop').attr('offset', '100%').attr('stop-color', '#4FACFE').attr('stop-opacity', 0)

    // ── Interactive peak markers ───────────────────────────────────────────────
    const visiblePeaks = peaks.filter(p => !hidden.has(p.phase))

    g.selectAll('.peak-marker')
      .data(visiblePeaks)
      .join('circle')
      .attr('class', 'peak-marker')
      .attr('cx', d => xScale(d.twoTheta))
      .attr('cy', d => yScale(d.intensity))
      .attr('r', 5)
      .attr('fill', d => PHASE_COLORS[d.phase])
      .attr('fill-opacity', 0.85)
      .attr('stroke', d => PHASE_COLORS[d.phase])
      .attr('stroke-width', 1.5)
      .attr('stroke-opacity', 0.4)
      .style('cursor', 'pointer')
      .attr('tabindex', '0')
      .attr('role', 'button')
      .attr('aria-label', (d: XRDPeak) => `${d.label}, d-spacing ${d.dSpacing} Å`)
      .on('mouseover', function (event: MouseEvent, d: XRDPeak) {
        d3.select(this).attr('r', 8).attr('fill-opacity', 1)
        const rect = (svgRef.current as SVGSVGElement).getBoundingClientRect()
        const wrap = (wrapRef.current as HTMLDivElement).getBoundingClientRect()
        setTooltip({
          x: event.clientX - wrap.left,
          y: event.clientY - wrap.top,
          peak: d,
        })
      })
      .on('mouseleave', function () {
        d3.select(this).attr('r', 5).attr('fill-opacity', 0.85)
        setTooltip(null)
      })
      .on('focus', function (event: FocusEvent, d: XRDPeak) {
        const el = this as SVGCircleElement
        const rect = el.getBoundingClientRect()
        const wrap = (wrapRef.current as HTMLDivElement).getBoundingClientRect()
        setTooltip({ x: rect.x - wrap.left, y: rect.y - wrap.top, peak: d })
      })
      .on('blur', function () {
        setTooltip(null)
      })

  }, [hidden, reducedMotion]) // eslint-disable-line react-hooks/exhaustive-deps

  // ── SVG export ────────────────────────────────────────────────────────────────
  function exportSVG() {
    if (!svgRef.current) return
    const xml  = new XMLSerializer().serializeToString(svgRef.current)
    const blob = new Blob([xml], { type: 'image/svg+xml' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url
    a.download = 'ZnO-SiO2-TiO2-XRD.svg'
    a.click()
    URL.revokeObjectURL(url)
  }

  // ── Phase legend toggle ───────────────────────────────────────────────────────
  function togglePhase(phase: string) {
    setHidden(prev => {
      const next = new Set(prev)
      if (next.has(phase)) next.delete(phase)
      else next.add(phase)
      return next
    })
  }

  return (
    <div className="flex flex-col gap-4">

      {/* Phase legend */}
      <div className="flex flex-wrap gap-3 items-center" role="group" aria-label="Toggle XRD phases">
        {Object.entries(PHASE_LABELS).map(([phase, label]) => (
          <button
            key={phase}
            onClick={() => togglePhase(phase)}
            aria-pressed={!hidden.has(phase)}
            className={`
              flex items-center gap-2 px-3 py-1 rounded text-xs font-mono border
              transition-all duration-150
              ${hidden.has(phase)
                ? 'opacity-30 dark:border-white/10 border-lattice/40'
                : 'opacity-100 dark:border-white/15 border-lattice/60'
              }
            `}
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: PHASE_COLORS[phase] }}
              aria-hidden="true"
            />
            {label}
          </button>
        ))}

        {/* Export SVG */}
        <button
          onClick={exportSVG}
          className="ml-auto text-xs font-mono dark:text-white/30 text-text-dark/40 hover:dark:text-signal hover:text-signal-dark transition-colors"
          aria-label="Export XRD chart as SVG"
          id="xrd-export-svg"
        >
          Export SVG
        </button>
      </div>

      {/* Chart area */}
      <div
        ref={wrapRef}
        className="relative w-full dark:bg-void-100 bg-white rounded border dark:border-white/6 border-lattice/40 p-2 overflow-hidden"
        role="figure"
        aria-label="XRD pattern chart"
      >
        <svg
          ref={svgRef}
          className="xrd-chart w-full block dark:text-white/40 text-black/40"
        />

        {/* Tooltip */}
        {tooltip && (
          <div
            className="
              absolute z-10 pointer-events-none
              dark:bg-void-200 bg-white
              border dark:border-white/10 border-lattice
              rounded p-3 text-xs font-mono
              shadow-xl
              min-w-[180px]
            "
            style={{
              left: Math.min(tooltip.x + 12, (wrapRef.current?.clientWidth ?? 400) - 210),
              top:  tooltip.y - 90,
            }}
            role="tooltip"
          >
            <div
              className="font-semibold mb-1"
              style={{ color: PHASE_COLORS[tooltip.peak.phase] }}
            >
              {tooltip.peak.label}
            </div>
            <div className="dark:text-white/60 text-text-dark/60 space-y-0.5">
              <div>Phase: {PHASE_LABELS[tooltip.peak.phase]}</div>
              <div>2&theta; = {tooltip.peak.twoTheta}°</div>
              <div>d-spacing = {tooltip.peak.dSpacing} Å</div>
              <div>I/I₀ = {tooltip.peak.intensity}%</div>
            </div>
          </div>
        )}
      </div>

      <p className="font-mono text-[10px] dark:text-white/25 text-text-dark/30 tracking-wide">
        XRD pattern — ZnO-SiO₂-TiO₂ ternary nanocomposite · Cu K&alpha; radiation (&lambda; = 1.5406 Å)
        · hover peaks for crystallographic assignments
      </p>
    </div>
  )
}
