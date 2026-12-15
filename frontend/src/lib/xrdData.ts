// ── XRD Dataset ────────────────────────────────────────────────────────────────
// Synthetic dataset modeled on realistic ZnO-SiO2-TiO2 XRD patterns.
// Peak positions and relative intensities derived from published literature:
//   - ZnO (wurtzite, JCPDS 36-1451)
//   - TiO2 anatase (JCPDS 21-1272)
//   - SiO2 amorphous broad hump
// To replace with real data: update the `peaks` array and regenerate via buildXRDPattern().

export interface XRDPeak {
  twoTheta: number    // 2θ in degrees
  intensity: number   // relative intensity (0–100)
  phase: 'ZnO' | 'TiO2' | 'SiO2'
  hkl: string         // Miller indices
  dSpacing: number    // d-spacing in Ångströms
  label: string       // annotation text
}

export const peaks: XRDPeak[] = [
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

// ── Gaussian broadening to simulate instrumental peak width ───────────────────

function gaussian(x: number, mu: number, sigma: number): number {
  return Math.exp(-0.5 * ((x - mu) / sigma) ** 2)
}

// ── Build continuous XRD pattern ──────────────────────────────────────────────
// Generates 600 (2θ, intensity) points with overlapping Gaussians.
// SiO2 amorphous hump is added as a broad Gaussian centered at ~22°.

export interface XRDDataPoint {
  twoTheta: number
  intensity: number
}

export function buildXRDPattern(): XRDDataPoint[] {
  const step = 0.1     // degrees
  const start = 10
  const end = 80
  const sigma = 0.22   // instrumental broadening (FWHM ≈ 0.52°)

  const result: XRDDataPoint[] = []
  const noise = () => (Math.random() - 0.5) * 1.5

  for (let t = start; t <= end; t += step) {
    // Sum all peak contributions
    let intensity = 0
    for (const peak of peaks) {
      intensity += peak.intensity * gaussian(t, peak.twoTheta, sigma)
    }

    // SiO2 amorphous broad hump centered at ~22°, FWHM ~8°
    intensity += 18 * gaussian(t, 22.0, 4.0)

    // Baseline + noise
    intensity += 2 + noise()

    result.push({ twoTheta: parseFloat(t.toFixed(2)), intensity: Math.max(0, intensity) })
  }

  return result
}
