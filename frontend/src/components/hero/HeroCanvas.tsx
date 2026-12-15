import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// ── Lattice point generator ────────────────────────────────────────────────────
// Generates a ZnO-like wurtzite hexagonal lattice point cloud.
// Lattice parameters: a = 3.25Å, c = 5.21Å (scaled to scene units)

function generateWurtziteLattice(count: number): Float32Array {
  const positions = new Float32Array(count * 3)
  const a = 1.2   // a-axis scale
  const c = 1.9   // c-axis scale (c/a ≈ 1.60, close to ZnO ideal)

  // Hexagonal basis vectors
  const a1 = new THREE.Vector3(a, 0, 0)
  const a2 = new THREE.Vector3(a * 0.5, a * Math.sqrt(3) / 2, 0)
  const a3 = new THREE.Vector3(0, 0, c)

  let i = 0
  const range = Math.ceil(Math.cbrt(count / 2)) + 1

  for (let nx = -range; nx <= range && i < count; nx++) {
    for (let ny = -range; ny <= range && i < count; ny++) {
      for (let nz = -range; nz <= range && i < count; nz++) {
        // Zn at (0,0,0) fractional
        const p = new THREE.Vector3()
          .addScaledVector(a1, nx)
          .addScaledVector(a2, ny)
          .addScaledVector(a3, nz)

        // Scatter slightly to feel organic, not perfectly rigid
        positions[i * 3]     = p.x + (Math.random() - 0.5) * 0.08
        positions[i * 3 + 1] = p.y + (Math.random() - 0.5) * 0.08
        positions[i * 3 + 2] = p.z + (Math.random() - 0.5) * 0.08
        i++

        if (i >= count) break
      }
    }
  }

  return positions
}

// ── Animated point cloud ──────────────────────────────────────────────────────

interface PointCloudProps {
  count: number
}

function PointCloud({ count }: PointCloudProps) {
  const ref = useRef<THREE.Points>(null)
  const { viewport } = useThree()
  const positions = useMemo(() => generateWurtziteLattice(count), [count])

  useFrame(({ clock, mouse }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime()

    // Slow auto-rotation
    ref.current.rotation.y = t * 0.06
    ref.current.rotation.x = Math.sin(t * 0.04) * 0.12

    // Mouse parallax — subtle tilt
    const targetX = (mouse.y * viewport.height) * 0.04
    const targetY = (mouse.x * viewport.width)  * 0.04
    ref.current.rotation.x += (targetX - ref.current.rotation.x) * 0.04
    ref.current.rotation.y += (targetY - ref.current.rotation.y) * 0.04
  })

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#4FACFE"
        size={0.035}
        sizeAttenuation
        depthWrite={false}
        opacity={0.85}
      />
    </Points>
  )
}

// ── Canvas export ─────────────────────────────────────────────────────────────

export function HeroCanvas() {
  const reducedMotion = useReducedMotion()

  // Reduce particle count on small screens for performance
  const particleCount = typeof window !== 'undefined' && window.innerWidth < 768 ? 380 : 980

  if (reducedMotion) {
    // Static fallback: a simple gradient — no canvas
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-void via-void to-void-200 dark:opacity-100 opacity-0" aria-hidden="true" />
    )
  }

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 55 }}
        gl={{ antialias: false, alpha: true }}
        dpr={Math.min(window.devicePixelRatio, 1.5)}
        style={{ background: 'transparent' }}
      >
        <PointCloud count={particleCount} />
      </Canvas>
    </div>
  )
}
