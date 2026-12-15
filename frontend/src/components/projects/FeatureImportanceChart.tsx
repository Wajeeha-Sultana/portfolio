import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { featureImportances, modelMetadata } from '@/lib/gradeData'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function FeatureImportanceChart() {
  const svgRef  = useRef<SVGSVGElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!svgRef.current || !wrapRef.current) return

    const totalW  = wrapRef.current.clientWidth
    const margin  = { top: 12, right: 60, bottom: 24, left: 160 }
    const width   = totalW  - margin.left - margin.right
    const height  = featureImportances.length * 34 - margin.top - margin.bottom

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()
    svg
      .attr('width',  totalW)
      .attr('height', height + margin.top + margin.bottom)
      .attr('viewBox', `0 0 ${totalW} ${height + margin.top + margin.bottom}`)
      .attr('aria-label', 'Feature importance chart for student grade prediction model')
      .attr('role', 'img')

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)

    // ── Scales ──────────────────────────────────────────────────────────────────
    const xScale = d3.scaleLinear()
      .domain([0, d3.max(featureImportances, d => d.importance)! * 1.12])
      .range([0, width])

    const yScale = d3.scaleBand()
      .domain(featureImportances.map(d => d.feature))
      .range([0, height])
      .padding(0.3)

    // ── Grid lines ───────────────────────────────────────────────────────────────
    g.append('g')
      .attr('class', 'grid')
      .call(
        d3.axisBottom(xScale)
          .ticks(5)
          .tickSize(height)
          .tickFormat(() => '')
      )
      .call(gg => {
        gg.select('.domain').remove()
        gg.selectAll('.tick line').attr('stroke', 'rgba(201,214,232,0.06)')
      })

    // ── Bars ────────────────────────────────────────────────────────────────────
    const bars = g.selectAll('.bar')
      .data(featureImportances)
      .join('rect')
      .attr('class', 'bar')
      .attr('y', d => yScale(d.feature)!)
      .attr('height', yScale.bandwidth())
      .attr('rx', 1)
      .attr('fill', (_, i) => d3.interpolateBlues(0.4 + i * 0.07))
      .attr('x', 0)

    if (reducedMotion) {
      bars.attr('width', d => xScale(d.importance))
    } else {
      bars
        .attr('width', 0)
        .transition()
        .duration(600)
        .delay((_, i) => i * 60)
        .ease(d3.easeQuadOut)
        .attr('width', d => xScale(d.importance))
    }

    // ── Value labels (right of bar) ──────────────────────────────────────────────
    g.selectAll('.bar-label')
      .data(featureImportances)
      .join('text')
      .attr('class', 'bar-label')
      .attr('y', d => yScale(d.feature)! + yScale.bandwidth() / 2 + 4)
      .attr('x', d => xScale(d.importance) + 6)
      .attr('fill', 'rgba(201,214,232,0.5)')
      .style('font-family', 'JetBrains Mono, monospace')
      .style('font-size', '10px')
      .text(d => `${(d.importance * 100).toFixed(1)}%`)

    // ── Feature labels (left) ──────────────────────────────────────────────────
    g.append('g')
      .call(d3.axisLeft(yScale)
        .tickSize(0)
        .tickFormat(feature => {
          const found = featureImportances.find(f => f.feature === feature)
          return found ? found.label : feature
        })
      )
      .call(gg => {
        gg.select('.domain').remove()
        gg.selectAll('text')
          .style('font-family', 'JetBrains Mono, monospace')
          .style('font-size', '11px')
          .attr('dx', '-8')
          .attr('fill', 'rgba(201,214,232,0.65)')
      })

  }, [reducedMotion])

  return (
    <div className="flex flex-col gap-3">
      {/* Model metadata */}
      <div className="flex flex-wrap gap-3 text-xs font-mono">
        <span className="tag-chip">{modelMetadata.algorithm}</span>
        <span className="tag-chip">{modelMetadata.records} records</span>
        <span className="tag-chip">R² = {modelMetadata.accuracy}</span>
        <span className="tag-chip">RMSE = {modelMetadata.rmse}</span>
        <span className="tag-chip">{modelMetadata.cv_folds}-fold CV</span>
      </div>

      <div
        ref={wrapRef}
        className="w-full dark:bg-void-100 bg-white rounded border dark:border-white/6 border-lattice/40 p-3"
        role="figure"
        aria-label="Feature importance chart"
      >
        <svg ref={svgRef} className="w-full block" />
      </div>
    </div>
  )
}
