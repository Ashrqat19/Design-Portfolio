import { useEffect, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import Sculpture, { type SculptureProps } from './Sculpture'

/**
 * A procedural photo studio: a neutral dome, overhead and frontal softboxes for
 * silver highlights, crisp strip lights, a dark floor for contrast and a brand-green
 * backdrop and bounce so the chrome picks up the forest green around it.
 */
function Studio({ compact }: { compact: boolean }) {
  return (
    <Environment resolution={compact ? 128 : 256} frames={1}>
      <mesh scale={40}>
        <sphereGeometry args={[1, 48, 24]} />
        <meshBasicMaterial color="#2c3a2e" side={THREE.BackSide} toneMapped={false} />
      </mesh>
      <mesh position={[0, -9, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[30, 48]} />
        <meshBasicMaterial color="#06060f" side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <Lightformer form="rect" color="#4F10FD" intensity={1.6} position={[0, 0, -12]} scale={[30, 14, 1]} />
      <Lightformer form="rect" intensity={3.2} position={[0, 9, 2]} scale={[16, 8, 1]} />
      <Lightformer form="rect" intensity={1.7} position={[0, 4, 12]} scale={[18, 5, 1]} />
      <Lightformer form="rect" intensity={1.1} position={[0, 0, 14]} scale={[24, 3, 1]} />
      <Lightformer form="rect" intensity={5} position={[-8, 1, 4]} scale={[1, 16, 1]} />
      <Lightformer form="rect" intensity={5} position={[8, 0, 3]} scale={[0.8, 16, 1]} />
      <Lightformer form="rect" intensity={3} position={[-4, -3, 9]} scale={[6, 0.6, 1]} />
      <Lightformer form="rect" color="#b7f04f" intensity={1.2} position={[0, -6, 8]} scale={[20, 4, 1]} />
      <Lightformer form="ring" intensity={8} position={[5, 5, 9]} scale={2.4} />
      <Lightformer form="circle" intensity={3} position={[-6, 5, 7]} scale={1.4} />
    </Environment>
  )
}

/** In demand mode (reduced motion) render a few frames so the environment map resolves. */
function SettleFrames() {
  const invalidate = useThree((state) => state.invalidate)
  useEffect(() => {
    let count = 0
    let frame = 0
    const loop = () => {
      invalidate()
      if (++count < 6) frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [invalidate])
  return null
}

export default function HeroCanvas({
  active,
  ...sculpture
}: SculptureProps & {
  /** Rendering pauses while the hero is covered. */
  active: boolean
}) {
  const [dpr, setDpr] = useState(() => Math.min(window.devicePixelRatio || 1, sculpture.compact ? 1.5 : 1.8))

  // R3F measures its container with a ResizeObserver whose first callback can land
  // before the component is flagged as mounted (seen in WebKit with a lazy canvas),
  // leaving the canvas unsized. A deferred resize guarantees the initial measurement.
  useEffect(() => {
    let second = 0
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => window.dispatchEvent(new Event('resize')))
    })
    const fallback = window.setTimeout(() => window.dispatchEvent(new Event('resize')), 450)
    return () => {
      cancelAnimationFrame(first)
      cancelAnimationFrame(second)
      window.clearTimeout(fallback)
    }
  }, [])

  return (
    <Canvas
      dpr={dpr}
      frameloop={sculpture.reduced ? 'demand' : active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', stencil: false }}
      camera={{ position: [0, 0, 10], fov: 30, near: 0.1, far: 60 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.1
      }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <PerformanceMonitor onDecline={() => setDpr((current) => Math.max(1, current - 0.4))} />
      <Sculpture {...sculpture} />
      <Studio compact={sculpture.compact} />
      {sculpture.reduced && <SettleFrames />}
    </Canvas>
  )
}
