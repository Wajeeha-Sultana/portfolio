import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * ModelPredictionChart — scatter plot of predicted vs. actual grades
 * with a perfect-prediction reference line.
 *
 * Synthetic dataset matching the statistical characteristics of the
 * 870-record student performance model (R² = 0.871, RMSE = 4.23).
 */

// ── Synthetic prediction data ────────────────────────────────────────────────
import { predictionData as PREDICTIONS } from '@/data/research'

export function ModelPredictionChart() {
  const svgRef    = useRef(null)
  const wrapRef   = useRef(null)
  const ttRef     = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!svgRef.current || !wrapRef.current) return

    const totalW  = wrapRef.current.clientWidth
    const margin  = { top: 20, right: 24, bottom: 52, left: 54 }
    const width   = totalW - margin.left - margin.right
    const height  = 260 - margin.top - margin.bottom

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()
    svg
      .attr('width',   totalW)
      .attr('height',  260)
      .attr('viewBox', `0 0 ${totalW} 260`)
      .attr('aria-label', 'Predicted vs actual grades scatter plot')
      .attr('role', 'img')

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)

    // ── Scales ────────────────────────────────────────────────────────────────
    const domain = [40, 102]
    const xScale = d3.scaleLinear().domain(domain).range([0, width])
    const yScale = d3.scaleLinear().domain(domain).range([height, 0])

    // ── Grid ──────────────────────────────────────────────────────────────────
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale).ticks(6).tickSize(-height).tickFormat(() => ''))
      .call(gg => { gg.select('.domain').remove(); gg.selectAll('.tick line').attr('stroke', 'rgba(201,214,232,0.06)') })

    g.append('g')
      .call(d3.axisLeft(yScale).ticks(6).tickSize(-width).tickFormat(() => ''))
      .call(gg => { gg.select('.domain').remove(); gg.selectAll('.tick line').attr('stroke', 'rgba(201,214,232,0.06)') })

    // ── Perfect-prediction line (y = x) ───────────────────────────────────────
    const lineData = domain.map(v => ({ x: v, y: v }))
    g.append('line')
      .attr('x1', xScale(domain[0])).attr('y1', yScale(domain[0]))
      .attr('x2', xScale(domain[1])).attr('y2', yScale(domain[1]))
      .attr('stroke', '#4FACFE').attr('stroke-width', 1.2)
      .attr('stroke-dasharray', '4 4').attr('opacity', 0.35)

    // ── Axes ──────────────────────────────────────────────────────────────────
    g.append('g').attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale).ticks(6))
      .call(gg => {
        gg.selectAll('text').style('font-family', 'JetBrains Mono, monospace').style('font-size', '10px').attr('fill', 'currentColor').attr('opacity', 0.45)
        gg.select('.domain').attr('stroke', 'rgba(201,214,232,0.15)')
        gg.selectAll('.tick line').attr('stroke', 'rgba(201,214,232,0.15)')
      })

    g.append('g')
      .call(d3.axisLeft(yScale).ticks(6))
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
      .text('Actual Grade (%)')

    g.append('text')
      .attr('transform', 'rotate(-90)').attr('x', -(height / 2)).attr('y', -40)
      .attr('text-anchor', 'middle')
      .style('font-family', 'JetBrains Mono, monospace').style('font-size', '11px').attr('fill', 'currentColor').attr('opacity', 0.45)
      .text('Predicted Grade (%)')

    // ── Scatter dots ──────────────────────────────────────────────────────────
    const residualColor = d => {
      const err = Math.abs(d.predicted - d.actual)
      return err < 3 ? '#4FACFE' : err < 6 ? '#A8D8EA' : '#C9D6E8'
    }

    const dots = g.selectAll('.dot')
      .data(PREDICTIONS)
      .join('circle')
      .attr('class', 'dot')
      .attr('cx', d => xScale(d.actual))
      .attr('cy', d => yScale(d.predicted))
      .attr('r', 5)
      .attr('fill', d => residualColor(d))
      .attr('fill-opacity', 0.75)
      .attr('stroke', d => residualColor(d))
      .attr('stroke-width', 1)
      .attr('stroke-opacity', 0.4)
      .style('cursor', 'pointer')
      .attr('tabindex', '0')
      .attr('role', 'button')
      .attr('aria-label', d => `Actual ${d.actual}%, predicted ${d.predicted}%, error ${Math.abs(d.predicted - d.actual).toFixed(1)}%`)

    if (!reducedMotion) {
      dots
        .attr('r', 0)
        .transition().duration(500).delay((_, i) => i * 30).ease(d3.easeBackOut.overshoot(1.5))
        .attr('r', 5)
    }

    // ── Hover ─────────────────────────────────────────────────────────────────
    dots
      .on('mouseover', function (event, d) {
        d3.select(this).attr('r', 8).attr('fill-opacity', 1)
        const wrap = wrapRef.current.getBoundingClientRect()
        const tt   = ttRef.current
        if (!tt) return
        const err  = (d.predicted - d.actual).toFixed(1)
        const color = residualColor(d)
        tt.style.display = 'block'
        tt.style.left = `${event.clientX - wrap.left + 10}px`
        tt.style.top  = `${event.clientY - wrap.top  - 70}px`
        tt.innerHTML = `<div style="color:${color};font-weight:600;margin-bottom:4px;">Prediction</div><div>Actual: ${d.actual}%</div><div>Predicted: ${d.predicted}%</div><div>Error: ${err > 0 ? '+' : ''}${err}%</div>`
      })
      .on('mousemove', function (event) {
        const wrap = wrapRef.current.getBoundingClientRect()
        const tt   = ttRef.current
        if (!tt) return
        tt.style.left = `${event.clientX - wrap.left + 10}px`
        tt.style.top  = `${event.clientY - wrap.top  - 70}px`
      })
      .on('mouseleave', function () {
        d3.select(this).attr('r', 5).attr('fill-opacity', 0.75)
        if (ttRef.current) ttRef.current.style.display = 'none'
      })

  }, [reducedMotion])

  return (
    <div className="flex flex-col gap-3">
      {/* Legend */}
      <div className="flex flex-wrap gap-3 items-center text-xs font-mono">
        <span className="flex items-center gap-1.5 dark:text-white/50 text-text-dark/55">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: '#4FACFE' }} aria-hidden="true" />
          error &lt; 3%
        </span>
        <span className="flex items-center gap-1.5 dark:text-white/50 text-text-dark/55">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: '#A8D8EA' }} aria-hidden="true" />
          error &lt; 6%
        </span>
        <span className="flex items-center gap-1.5 dark:text-white/50 text-text-dark/55">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: '#C9D6E8' }} aria-hidden="true" />
          error &ge; 6%
        </span>
        <span className="flex items-center gap-1.5 dark:text-white/30 text-text-dark/40 ml-2">
          <svg width="20" height="6" aria-hidden="true"><line x1="0" y1="3" x2="20" y2="3" stroke="#4FACFE" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.5" /></svg>
          perfect fit
        </span>
      </div>

      {/* Chart */}
      <div
        ref={wrapRef}
        className="relative w-full dark:bg-void-100 bg-white rounded border dark:border-white/6 border-lattice/40 p-2 overflow-hidden"
        role="figure"
        aria-label="Predicted vs actual grade scatter plot"
      >
        <svg ref={svgRef} className="w-full block dark:text-white/40 text-black/40" />
        <div
          ref={ttRef}
          style={{ display: 'none', position: 'absolute', zIndex: 10, pointerEvents: 'none', minWidth: '160px' }}
          className="dark:bg-void-200 bg-white border dark:border-white/10 border-lattice rounded p-3 text-xs font-mono shadow-xl dark:text-white/60 text-text-dark/60 space-y-0.5"
        />
      </div>

      <p className="font-mono text-[10px] dark:text-white/25 text-text-dark/30 tracking-wide">
        Predicted vs actual — Random Forest · R² = 0.871 · RMSE = 4.23 · 870 records · hover points for detail
      </p>
    </div>
  )
}
