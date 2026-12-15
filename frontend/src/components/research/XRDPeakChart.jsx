import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { xrdPeaks as peaks } from '@/data/research'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * XRDPeakChart — vertical bar chart of discrete Bragg peak intensities.
 * Colour-coded by phase (ZnO / TiO₂ / SiO₂) with hover tooltip.
 */

const PHASE_COLORS = {
  ZnO:  '#4FACFE',
  TiO2: '#A8D8EA',
  SiO2: '#C9D6E8',
}

const PHASE_LABELS = {
  ZnO:  'ZnO (Wurtzite)',
  TiO2: 'TiO₂ (Anatase)',
  SiO2: 'SiO₂ (Amorphous)',
}

export function XRDPeakChart() {
  const svgRef    = useRef(null)
  const wrapRef   = useRef(null)
  const ttRef     = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!svgRef.current || !wrapRef.current) return

    const wrapper = wrapRef.current
    const totalW  = wrapper.clientWidth
    const margin  = { top: 20, right: 20, bottom: 52, left: 54 }
    const width   = totalW - margin.left - margin.right
    const height  = 240   - margin.top  - margin.bottom

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()
    svg
      .attr('width',   totalW)
      .attr('height',  240)
      .attr('viewBox', `0 0 ${totalW} 240`)
      .attr('aria-label', 'XRD peak intensities — ZnO-SiO₂-TiO₂ nanocomposite')
      .attr('role', 'img')

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)

    // ── Scales ───────────────────────────────────────────────────────────────
    const xScale = d3.scaleLinear().domain([10, 80]).range([0, width])
    const yScale = d3.scaleLinear().domain([0, 110]).range([height, 0])
    const barW   = Math.max(4, (width / (80 - 10)) * 0.8)

    // ── Grid ─────────────────────────────────────────────────────────────────
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale).ticks(7).tickSize(-height).tickFormat(() => ''))
      .call(gg => { gg.select('.domain').remove(); gg.selectAll('.tick line').attr('stroke', 'rgba(201,214,232,0.06)') })

    g.append('g')
      .call(d3.axisLeft(yScale).ticks(5).tickSize(-width).tickFormat(() => ''))
      .call(gg => { gg.select('.domain').remove(); gg.selectAll('.tick line').attr('stroke', 'rgba(201,214,232,0.06)') })

    // ── Axes ─────────────────────────────────────────────────────────────────
    g.append('g').attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale).ticks(7).tickFormat(d => `${d}°`))
      .call(gg => {
        gg.selectAll('text').style('font-family', 'JetBrains Mono, monospace').style('font-size', '10px').attr('fill', 'currentColor').attr('opacity', 0.45)
        gg.select('.domain').attr('stroke', 'rgba(201,214,232,0.15)')
        gg.selectAll('.tick line').attr('stroke', 'rgba(201,214,232,0.15)')
      })

    g.append('g')
      .call(d3.axisLeft(yScale).ticks(5))
      .call(gg => {
        gg.selectAll('text').style('font-family', 'JetBrains Mono, monospace').style('font-size', '10px').attr('fill', 'currentColor').attr('opacity', 0.45)
        gg.select('.domain').attr('stroke', 'rgba(201,214,232,0.15)')
        gg.selectAll('.tick line').attr('stroke', 'rgba(201,214,232,0.15)')
      })

    // Axis labels
    g.append('text')
      .attr('x', width / 2).attr('y', height + 42)
      .attr('text-anchor', 'middle')
      .style('font-family', 'JetBrains Mono, monospace').style('font-size', '11px').attr('fill', 'currentColor').attr('opacity', 0.45)
      .text('2θ (degrees)')

    g.append('text')
      .attr('transform', 'rotate(-90)').attr('x', -(height / 2)).attr('y', -40)
      .attr('text-anchor', 'middle')
      .style('font-family', 'JetBrains Mono, monospace').style('font-size', '11px').attr('fill', 'currentColor').attr('opacity', 0.45)
      .text('Intensity (a.u.)')

    // ── Bars ─────────────────────────────────────────────────────────────────
    const bars = g.selectAll('.peak-bar')
      .data(peaks)
      .join('rect')
      .attr('class', 'peak-bar')
      .attr('x', d => xScale(d.twoTheta) - barW / 2)
      .attr('width', barW)
      .attr('rx', 2)
      .attr('fill', d => PHASE_COLORS[d.phase])
      .attr('fill-opacity', 0.82)
      .style('cursor', 'pointer')
      .attr('tabindex', '0')
      .attr('role', 'button')
      .attr('aria-label', d => `${d.label}, 2theta ${d.twoTheta} degrees, intensity ${d.intensity}`)

    if (reducedMotion) {
      bars.attr('y', d => yScale(d.intensity)).attr('height', d => height - yScale(d.intensity))
    } else {
      bars
        .attr('y', height).attr('height', 0)
        .transition().duration(600).delay((_, i) => i * 45).ease(d3.easeQuadOut)
        .attr('y', d => yScale(d.intensity))
        .attr('height', d => height - yScale(d.intensity))
    }

    // ── Hover interaction ─────────────────────────────────────────────────────
    bars
      .on('mouseover', function (event, d) {
        d3.select(this).attr('fill-opacity', 1).attr('stroke', PHASE_COLORS[d.phase]).attr('stroke-width', 1)
        const wrap = wrapRef.current.getBoundingClientRect()
        const tt   = ttRef.current
        if (!tt) return
        tt.style.display = 'block'
        tt.style.left    = `${event.clientX - wrap.left + 10}px`
        tt.style.top     = `${event.clientY - wrap.top  - 80}px`
        tt.innerHTML = `<div style="color:${PHASE_COLORS[d.phase]};font-weight:600;margin-bottom:4px;">${d.label}</div><div>Phase: ${PHASE_LABELS[d.phase]}</div><div>2\u03b8 = ${d.twoTheta}\u00b0</div><div>hkl = ${d.hkl}</div><div>d = ${d.dSpacing} \u00c5</div><div>I/I\u2080 = ${d.intensity}%</div>`
      })
      .on('mousemove', function (event) {
        const wrap = wrapRef.current.getBoundingClientRect()
        const tt   = ttRef.current
        if (!tt) return
        tt.style.left = `${event.clientX - wrap.left + 10}px`
        tt.style.top  = `${event.clientY - wrap.top  - 80}px`
      })
      .on('mouseleave', function () {
        d3.select(this).attr('fill-opacity', 0.82).attr('stroke', null)
        if (ttRef.current) ttRef.current.style.display = 'none'
      })

  }, [reducedMotion])

  return (
    <div className="flex flex-col gap-3">
      {/* Phase legend */}
      <div className="flex flex-wrap gap-3 items-center" role="group" aria-label="XRD phase key">
        {Object.entries(PHASE_LABELS).map(([phase, label]) => (
          <span key={phase} className="flex items-center gap-1.5 text-xs font-mono dark:text-white/50 text-text-dark/55">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: PHASE_COLORS[phase] }} aria-hidden="true" />
            {label}
          </span>
        ))}
      </div>

      {/* Chart */}
      <div
        ref={wrapRef}
        className="relative w-full dark:bg-void-100 bg-white rounded border dark:border-white/6 border-lattice/40 p-2 overflow-hidden"
        role="figure"
        aria-label="XRD peak intensity chart"
      >
        <svg ref={svgRef} className="w-full block dark:text-white/40 text-black/40" />
        <div
          ref={ttRef}
          style={{ display: 'none', position: 'absolute', zIndex: 10, pointerEvents: 'none', minWidth: '170px' }}
          className="dark:bg-void-200 bg-white border dark:border-white/10 border-lattice rounded p-3 text-xs font-mono shadow-xl dark:text-white/60 text-text-dark/60 space-y-0.5"
        />
      </div>

      <p className="font-mono text-[10px] dark:text-white/25 text-text-dark/30 tracking-wide">
        Discrete Bragg peak intensities — ZnO-SiO₂-TiO₂ · hover bars for crystallographic detail
      </p>
    </div>
  )
}
