import { useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

export interface SculptureProps {
  /** Hero scroll progress, 0 at the top to 1 when the next section covers it. */
  progress: MutableRefObject<number>
  /** Normalised pointer position, -1..1 on both axes. */
  pointer: MutableRefObject<{ x: number; y: number }>
  reduced: boolean
  compact: boolean
}

interface Piece {
  pos: THREE.Vector3
  rot: THREE.Euler
  /** Direction the piece drifts when the sculpture fragments. */
  dir: THREE.Vector3
  /** Extra rotation applied while fragmenting. */
  spin: THREE.Vector3
  phase: number
}

const { damp, smoothstep, lerp } = THREE.MathUtils
const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
const e = (x: number, y: number, z: number) => new THREE.Euler(x, y, z)
const easeOutExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x))
const smooth01 = (x: number) => x * x * (3 - 2 * x)

/*
 * "The Maker's A" — an impossible chrome monogram.
 * Seen head-on, an architectural arch and a UI toggle crossbar read as a rounded
 * "A" (the site's mark). The crossbar passes in front of one leg and behind the
 * other; a keycap tile stands in for the mark's dot, an orbit ring is threaded
 * through a leg, and a typographic stroke fragment floats at its foot.
 */
const PIECES: Record<'arch' | 'bar' | 'tile' | 'ring' | 'curl', Piece> = {
  arch: { pos: v(0, 0.05, 0), rot: e(0, 0, 0), dir: v(-0.3, 0.45, -0.6), spin: v(0.3, 0.8, 0.18), phase: 0 },
  bar: { pos: v(0, -0.32, 0), rot: e(0, 0.42, Math.PI / 2), dir: v(-1.15, -0.4, 0.95), spin: v(0.1, 1.2, 0.5), phase: 1.3 },
  tile: { pos: v(1.44, 1.32, 0.12), rot: e(0.38, -0.62, 0.32), dir: v(1.05, 0.95, 0.6), spin: v(1.7, 1.3, 0.9), phase: 2.1 },
  ring: { pos: v(0.9, -0.62, 0), rot: e(Math.PI / 2 - 0.42, 0.28, 0), dir: v(0.85, -0.75, 0.8), spin: v(0.8, 0.9, 0.2), phase: 3.4 },
  curl: { pos: v(-1.55, -1.08, 0.55), rot: e(0.95, 0.35, 2.45), dir: v(-1.1, -0.95, 1), spin: v(1.2, 1.5, 0.6), phase: 4.2 },
}

function place(obj: THREE.Object3D, piece: Piece, spread: number, t: number, idle: number) {
  const wobble = Math.sin(t * 0.7 + piece.phase) * 0.05 * idle
  obj.position.copy(piece.pos).addScaledVector(piece.dir, spread * 1.15)
  obj.position.y += Math.sin(t * 0.9 + piece.phase) * 0.035 * idle
  obj.rotation.set(
    piece.rot.x + piece.spin.x * spread + wobble,
    piece.rot.y + piece.spin.y * spread + wobble * 0.6,
    piece.rot.z + piece.spin.z * spread,
  )
}

export default function Sculpture({ progress, pointer, reduced, compact }: SculptureProps) {
  const root = useRef<THREE.Group>(null)
  const arch = useRef<THREE.Group>(null)
  const bar = useRef<THREE.Group>(null)
  const knob = useRef<THREE.Mesh>(null)
  const tile = useRef<THREE.Mesh>(null)
  const ring = useRef<THREE.Mesh>(null)
  const curl = useRef<THREE.Group>(null)
  const dot = useRef<THREE.Mesh>(null)
  const intro = useRef(reduced ? 1 : 0)
  const viewport = useThree((state) => state.viewport)

  const detail = compact ? { tube: 36, path: 120, sphere: 40, smooth: 4 } : { tube: 56, path: 200, sphere: 64, smooth: 6 }

  const geometry = useMemo(
    () => ({
      arch: new THREE.TorusGeometry(0.9, 0.3, detail.tube, detail.path, Math.PI),
      leg: new THREE.CapsuleGeometry(0.3, 0.9, 16, detail.tube),
      bar: new THREE.CapsuleGeometry(0.19, 2.35, 16, detail.tube),
      knob: new THREE.SphereGeometry(0.27, detail.sphere, detail.sphere / 2),
      ring: new THREE.TorusGeometry(0.64, 0.07, 24, detail.path),
      curl: new THREE.TorusGeometry(0.46, 0.17, detail.tube, detail.path, Math.PI * 0.8),
      cap: new THREE.SphereGeometry(0.17, detail.sphere, detail.sphere / 2),
      dot: new THREE.SphereGeometry(0.13, 32, 16),
    }),
    [detail.tube, detail.path, detail.sphere],
  )

  const materials = useMemo(
    () => ({
      chrome: new THREE.MeshPhysicalMaterial({
        color: '#f4f2ea',
        metalness: 1,
        roughness: 0.06,
        envMapIntensity: 1.2,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
      }),
      satin: new THREE.MeshPhysicalMaterial({
        color: '#d9d7ca',
        metalness: 1,
        roughness: 0.26,
        envMapIntensity: 1.1,
        clearcoat: 0.8,
        clearcoatRoughness: 0.18,
      }),
    }),
    [],
  )

  useEffect(() => () => Object.values(geometry).forEach((g) => g.dispose()), [geometry])
  useEffect(() => () => Object.values(materials).forEach((m) => m.dispose()), [materials])

  // Fit the ~3.9 x 3.2 unit sculpture into the visible frustum.
  const fit = Math.min(
    (viewport.height * (compact ? 0.56 : 0.6)) / 3.2,
    (viewport.width * (compact ? 0.82 : 0.6)) / 3.9,
  )

  useFrame((state, delta) => {
    const g = root.current
    if (!g || !arch.current || !bar.current || !knob.current || !tile.current || !ring.current || !curl.current || !dot.current) {
      return
    }
    const dt = Math.min(delta, 1 / 30)
    const t = state.clock.elapsedTime
    const idle = reduced ? 0 : 1

    // Self-assembly on load: pieces start apart and lock together.
    if (intro.current < 1) intro.current = Math.min(1, intro.current + dt / 2.6)
    const assembled = easeOutExpo(intro.current)

    // Scroll fragments the sculpture as the hero hands over to the next section.
    const explode = reduced ? 0 : smoothstep(progress.current, 0.02, 0.85)
    const spread = Math.max(explode, (1 - assembled) * 1.35)
    const px = reduced ? 0 : pointer.current.x
    const py = reduced ? 0 : pointer.current.y

    g.rotation.y = damp(g.rotation.y, Math.sin(t * 0.3) * 0.5 * idle + px * 0.5 + explode * 1.7 - (1 - assembled) * 2.4, 3.2, dt)
    g.rotation.x = damp(g.rotation.x, Math.sin(t * 0.22 + 1.2) * 0.1 * idle + py * 0.28 + explode * 0.4, 3.2, dt)
    g.rotation.z = damp(g.rotation.z, Math.sin(t * 0.18) * 0.05 * idle - explode * 0.2, 2.5, dt)
    g.position.x = damp(g.position.x, px * 0.2, 2.6, dt)
    g.position.y = damp(g.position.y, -py * 0.14 + Math.sin(t * 0.85) * 0.07 * idle + explode * 0.35, 2.6, dt)
    g.scale.setScalar(damp(g.scale.x, fit * (0.6 + 0.4 * assembled) * (1 + explode * 0.14), 4, dt))

    place(arch.current, PIECES.arch, spread, t, idle)
    place(bar.current, PIECES.bar, spread, t, idle)
    place(tile.current, PIECES.tile, spread, t, idle)
    place(ring.current, PIECES.ring, spread, t, idle)
    place(curl.current, PIECES.curl, spread, t, idle)
    ring.current.scale.setScalar(1 + explode * 0.55)

    // The crossbar is a toggle: its knob slides across every few seconds.
    const cycle = (t % 6.4) / 6.4
    let k = cycle < 0.42 ? 0 : cycle < 0.52 ? smooth01((cycle - 0.42) / 0.1) : cycle < 0.92 ? 1 : 1 - smooth01((cycle - 0.92) / 0.08)
    if (reduced) k = 1
    knob.current.position.y = lerp(-0.95, 0.95, k)

    // A cursor-like dot orbits through the composition, passing in front and behind.
    const a = t * 0.55 * idle + 0.6
    const r = 2.05 + spread
    dot.current.position.set(Math.cos(a) * r, 0.25 + Math.sin(a * 2) * 0.2 + Math.sin(a) * r * 0.32, Math.sin(a) * r * 0.75)
  })

  return (
    <group ref={root} scale={fit * 0.6}>
      <group ref={arch}>
        <mesh geometry={geometry.arch} material={materials.chrome} />
        <mesh geometry={geometry.leg} material={materials.chrome} position={[-0.9, -0.45, 0]} />
        <mesh geometry={geometry.leg} material={materials.chrome} position={[0.9, -0.45, 0]} />
      </group>
      <group ref={bar}>
        <mesh geometry={geometry.bar} material={materials.satin} />
        <mesh ref={knob} geometry={geometry.knob} material={materials.chrome} />
      </group>
      <RoundedBox ref={tile} args={[0.8, 0.8, 0.3]} radius={0.14} smoothness={detail.smooth} material={materials.chrome} />
      <mesh ref={ring} geometry={geometry.ring} material={materials.chrome} />
      <group ref={curl}>
        <mesh geometry={geometry.curl} material={materials.chrome} />
        <mesh geometry={geometry.cap} material={materials.chrome} position={[0.46, 0, 0]} />
        <mesh
          geometry={geometry.cap}
          material={materials.chrome}
          position={[0.46 * Math.cos(Math.PI * 0.8), 0.46 * Math.sin(Math.PI * 0.8), 0]}
        />
      </group>
      <mesh ref={dot} geometry={geometry.dot} material={materials.chrome} />
    </group>
  )
}
