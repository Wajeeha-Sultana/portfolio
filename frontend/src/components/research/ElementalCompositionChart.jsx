import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * ElementalCompositionChart — donut / radial bar chart showing the
 * nominal molar composition of the ZnO-SiO2-TiO2 ternary nanocomposite.
 *
 * Data is based on the synthesis stoichiometry reported in the research project.
 * The three sectors represent the oxide mole-fraction ratios in the composite.
 */

import { compositionData as COMPOSITION } from '@/data/research'
export function ElementalCompositionChart() {
  const svgRef  = useRef(null)
  const wrapRef = useRef(null)
  const ttRef   = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!svgRef.current || !wrapRef.current) return

    const totalW  = wrapRef.current.clientWidth
    const size    = Math.min(totalW, 260)
    const cx      = size / 2
    const cy      = size / 2
    const outerR  = size * 0.42
    const innerR  = size * 0.24

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()
    svg
      .attr('width',   size)
      .attr('height',  size)
      .attr('viewBox', `0 0 ${size} ${size}`)
      .attr('aria-label', 'Elemental composition of ZnO-SiO2-TiO2 nanocomposite')
      .attr('role', 'img')

    const g = svg.append('g').attr('transform', `translate(${cx},${cy})`)

    // ── Pie layout ────────────────────────────────────────────────────────────
    const pie = d3.pie().value(d => d.fraction).sort(null).padAngle(0.03)
    const arc = d3.arc().innerRadius(innerR).outerRadius(outerR).cornerRadius(3)
    const arcHover = d3.arc().innerRadius(innerR).outerRadius(outerR + 8).cornerRadius(3)

    const arcs = pie(COMPOSITION)

    // ── Sectors ───────────────────────────────────────────────────────────────
    const paths = g.selectAll('.sector')
      .data(arcs)
      .join('path')
      .attr('class', 'sector')
      .attr('fill', d => d.data.color)
      .attr('fill-opacity', 0.85)
      .style('cursor', 'pointer')
      .attr('tabindex', '0')
      .attr('role', 'button')
      .attr('aria-label', d => `${d.data.oxide} ${(d.data.fraction * 100).toFixed(0)}%`)

    if (reducedMotion) {
      paths.attr('d', arc)
    } else {
      paths
        .attr('d', arc)
        .attr('opacity', 0)
        .transition().duration(700).delay((_, i) => i * 120).ease(d3.easeCubicOut)
        .attr('opacity', 1)
    }

    // ── Hover ─────────────────────────────────────────────────────────────────
    paths
      .on('mouseover', function (event, d) {
        d3.select(this).attr('d', arcHover(d)).attr('fill-opacity', 1)
        const wrap = wrapRef.current.getBoundingClientRect()
        const tt   = ttRef.current
        if (!tt) return
        tt.style.display = 'block'
        tt.style.left = `${event.clientX - wrap.left + 10}px`
        tt.style.top  = `${event.clientY - wrap.top  - 60}px`
        tt.innerHTML = `<div style="color:${d.data.color};font-weight:600;margin-bottom:4px;">${d.data.oxide}</div><div>${d.data.label}</div><div>Mole fraction: ${(d.data.fraction * 100).toFixed(0)} mol%</div>`
      })
      .on('mousemove', function (event) {
        const wrap = wrapRef.current.getBoundingClientRect()
        const tt   = ttRef.current
        if (!tt) return
        tt.style.left = `${event.clientX - wrap.left + 10}px`
        tt.style.top  = `${event.clientY - wrap.top  - 60}px`
      })
      .on('mouseleave', function (_, d) {
        d3.select(this).attr('d', arc(d)).attr('fill-opacity', 0.85)
        if (ttRef.current) ttRef.current.style.display = 'none'
      })

    // ── Centre label ──────────────────────────────────────────────────────────
    g.append('text')
      .attr('text-anchor', 'middle').attr('dy', '-0.2em')
      .style('font-family', 'JetBrains Mono, monospace').style('font-size', `${size * 0.075}px`).style('font-weight', '600')
      .attr('fill', 'currentColor').attr('opacity', 0.7)
      .text('Ternary')

    g.append('text')
      .attr('text-anchor', 'middle').attr('dy', '1.1em')
      .style('font-family', 'JetBrains Mono, monospace').style('font-size', `${size * 0.055}px`)
      .attr('fill', 'currentColor').attr('opacity', 0.4)
      .text('nanocomposite')

    // ── Outer labels ──────────────────────────────────────────────────────────
    const labelArc = d3.arc().innerRadius(outerR + 14).outerRadius(outerR + 14)
    g.selectAll('.pie-label')
      .data(arcs)
      .join('text')
      .attr('class', 'pie-label')
      .attr('transform', d => `translate(${labelArc.centroid(d)})`)
      .attr('text-anchor', 'middle')
      .attr('dy', '0.35em')
      .style('font-family', 'JetBrains Mono, monospace').style('font-size', `${size * 0.055}px`).style('font-weight', '600')
      .attr('fill', d => d.data.color)
      .text(d => `${(d.data.fraction * 100).toFixed(0)}%`)

  }, [reducedMotion])

  return (
    <div className="flex flex-col gap-3">
      {/* Legend */}
      <div className="flex flex-wrap gap-3 items-center" role="list" aria-label="Composition key">
        {COMPOSITION.map(c => (
          <span key={c.oxide} className="flex items-center gap-1.5 text-xs font-mono dark:text-white/50 text-text-dark/55" role="listitem">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: c.color }} aria-hidden="true" />
            {c.oxide} — {c.label}
          </span>
        ))}
      </div>

      {/* Chart */}
      <div
        ref={wrapRef}
        className="relative w-full dark:bg-void-100 bg-white rounded border dark:border-white/6 border-lattice/40 p-4 overflow-hidden flex justify-center"
        role="figure"
        aria-label="Elemental composition chart"
      >
        <svg ref={svgRef} className="dark:text-white/60 text-black/60" />
        <div
          ref={ttRef}
          style={{ display: 'none', position: 'absolute', zIndex: 10, pointerEvents: 'none', minWidth: '180px' }}
          className="dark:bg-void-200 bg-white border dark:border-white/10 border-lattice rounded p-3 text-xs font-mono shadow-xl dark:text-white/60 text-text-dark/60 space-y-0.5"
        />
      </div>

      <p className="font-mono text-[10px] dark:text-white/25 text-text-dark/30 tracking-wide">
        Nominal molar composition — ZnO : TiO₂ : SiO₂ = 55 : 30 : 15 · hover sectors for detail
      </p>
    </div>
  )
}
