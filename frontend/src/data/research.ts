// ── XRD Data ──────────────────────────────────────────────────────────────────

export interface XRDPeak {
  twoTheta: number
  intensity: number
  phase: 'ZnO' | 'TiO2' | 'SiO2'
  hkl: string
  dSpacing: number
  label: string
}

export const xrdPeaks: XRDPeak[] = [
  // ZnO wurtzite peaks
  { twoTheta: 31.78, intensity: 57,  phase: 'ZnO',  hkl: '(100)', dSpacing: 2.814, label: 'ZnO (100)' },
  { twoTheta: 34.44, intensity: 44,  phase: 'ZnO',  hkl: '(002)', dSpacing: 2.602, label: 'ZnO (002)' },
  { twoTheta: 36.25, intensity: 100, phase: 'ZnO',  hkl: '(101)', dSpacing: 2.476, label: 'ZnO (101)' },
  { twoTheta: 47.54, intensity: 23,  phase: 'ZnO',  hkl: '(102)', dSpacing: 1.911, label: 'ZnO (102)' },
  { twoTheta: 56.61, intensity: 31,  phase: 'ZnO',  hkl: '(110)', dSpacing: 1.625, label: 'ZnO (110)' },
  { twoTheta: 62.86, intensity: 29,  phase: 'ZnO',  hkl: '(103)', dSpacing: 1.478, label: 'ZnO (103)' },
  { twoTheta: 67.96, intensity: 19,  phase: 'ZnO',  hkl: '(112)', dSpacing: 1.378, label: 'ZnO (112)' },
  { twoTheta: 69.10, intensity: 17,  phase: 'ZnO',  hkl: '(201)', dSpacing: 1.358, label: 'ZnO (201)' },

  // TiO2 anatase peaks
  { twoTheta: 25.28, intensity: 62,  phase: 'TiO2', hkl: '(101)', dSpacing: 3.520, label: 'TiO₂ (101)' },
  { twoTheta: 37.80, intensity: 18,  phase: 'TiO2', hkl: '(004)', dSpacing: 2.378, label: 'TiO₂ (004)' },
  { twoTheta: 48.05, intensity: 22,  phase: 'TiO2', hkl: '(200)', dSpacing: 1.893, label: 'TiO₂ (200)' },
  { twoTheta: 53.89, intensity: 11,  phase: 'TiO2', hkl: '(105)', dSpacing: 1.700, label: 'TiO₂ (105)' },
  { twoTheta: 55.06, intensity: 13,  phase: 'TiO2', hkl: '(211)', dSpacing: 1.667, label: 'TiO₂ (211)' },
]

export interface XRDDataPoint {
  twoTheta: number
  intensity: number
}

function gaussian(x: number, mu: number, sigma: number): number {
  return Math.exp(-0.5 * ((x - mu) / sigma) ** 2)
}

export function buildXRDPattern(): XRDDataPoint[] {
  const step = 0.1
  const start = 10
  const end = 80
  const sigma = 0.22

  const result: XRDDataPoint[] = []
  // Instead of random noise which causes hydration mismatches or changes each render,
  // we'll use a pseudo-random function so the chart is identical every time it renders.
  const pseudoRandom = (t: number) => (Math.sin(t * 123.456) * 1.5) - 0.75

  for (let t = start; t <= end; t += step) {
    let intensity = 0
    for (const peak of xrdPeaks) {
      intensity += peak.intensity * gaussian(t, peak.twoTheta, sigma)
    }
    intensity += 18 * gaussian(t, 22.0, 4.0)
    intensity += 2 + pseudoRandom(t)
    result.push({ twoTheta: parseFloat(t.toFixed(2)), intensity: Math.max(0, intensity) })
  }
  return result
}

// ── Elemental Composition Data ────────────────────────────────────────────────

export const compositionData = [
  { oxide: 'ZnO',  fraction: 0.55, color: '#4FACFE', label: 'Zinc Oxide' },
  { oxide: 'TiO₂', fraction: 0.30, color: '#A8D8EA', label: 'Titanium Dioxide' },
  { oxide: 'SiO₂', fraction: 0.15, color: '#C9D6E8', label: 'Silicon Dioxide' },
]

// ── Model Prediction Data ─────────────────────────────────────────────────────

export const predictionData = [
  { actual: 45, predicted: 47.8 }, { actual: 52, predicted: 54.1 },
  { actual: 58, predicted: 56.3 }, { actual: 61, predicted: 63.2 },
  { actual: 65, predicted: 62.8 }, { actual: 67, predicted: 70.5 },
  { actual: 70, predicted: 68.4 }, { actual: 72, predicted: 74.9 },
  { actual: 74, predicted: 71.2 }, { actual: 76, predicted: 79.3 },
  { actual: 78, predicted: 75.6 }, { actual: 80, predicted: 82.1 },
  { actual: 81, predicted: 78.4 }, { actual: 83, predicted: 85.7 },
  { actual: 85, predicted: 83.2 }, { actual: 86, predicted: 89.4 },
  { actual: 88, predicted: 86.1 }, { actual: 89, predicted: 91.8 },
  { actual: 91, predicted: 88.5 }, { actual: 92, predicted: 94.2 },
  { actual: 94, predicted: 91.7 }, { actual: 95, predicted: 97.0 },
  { actual: 97, predicted: 94.3 }, { actual: 99, predicted: 96.8 },
]
