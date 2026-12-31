import { usePreferences } from '../preferences'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Grid } from '@react-three/drei/core/Grid.js'
import { OrbitControls } from '@react-three/drei/core/OrbitControls.js'
import { useLayoutEffect, useRef } from 'react'
import { PerspectiveCamera, Vector3 } from 'three'
import { Viewer } from './parts'
import type { MechanismDefinition, SceneProps } from './types'
import { advance } from './motion'

type View = SceneProps & {
  d: MechanismDefinition
  playing: boolean
  speed: number
  grid: boolean
  labels: boolean
  select: (id: string) => void
  gridCell: string
  gridSection: string
  home: number
}
type Report = { geometries: number; textures: number; frame: number; id: string; phase: number }
declare global {
  interface Window {
    labInfo?: Report
  }
}
function Stage({ d, playing, speed, grid, labels, select, home, gridCell, gridSection, ...props }: View) {
  const { camera, size, invalidate } = useThree()
  // Update the pose, its projected labels and renderer statistics after changes.
  useLayoutEffect(() => {
    invalidate(3)
  })
  const { mode, values, motion, selected } = props
  const last = useRef(0)
  const distance = Math.hypot(...d.camera)
  useLayoutEffect(() => {
    const eye = camera as PerspectiveCamera
    eye.fov =
      (2 * Math.atan(Math.tan((16 * Math.PI) / 180) * Math.max(1, (1.4 * size.height) / size.width)) * 180) /
      Math.PI
    eye.updateProjectionMatrix()
  }, [camera, size])
  useLayoutEffect(() => {
    camera.position.set(...d.camera)
    camera.lookAt(0, 0, 0)
    document.body.style.cursor = ''
  }, [d.id, home, camera])
  const rpm = d.rpm(values, mode),
    aux = d.auxRpm?.(values, mode) ?? 0
  const axis = useRef([new Vector3(), new Vector3(), new Vector3()])
  useFrame(({ gl, clock }, delta) => {
    if (playing) {
      motion.current = advance(motion.current, delta, speed, rpm, aux, d.slowdown)
      invalidate()
    }
    if (!playing || clock.elapsedTime - last.current > 0.09 || last.current === 0) {
      last.current = clock.elapsedTime
      // R3F may dispose unmounted geometries at idle, after the last demand frame.
      // Read live counters even while the view is paused.
      window.labInfo = {
        get geometries() {
          return gl.info.memory.geometries
        },
        get textures() {
          return gl.info.memory.textures
        },
        id: d.id,
        frame: gl.info.render.frame,
        phase: motion.current.phase,
      }
      axis.current.forEach((v, i) => {
        v.set(+(i === 0), +(i === 1), +(i === 2)).applyQuaternion(camera.quaternion.clone().invert())
        const line = document.getElementById('axis-' + i)
        line?.setAttribute('x2', String(36 + v.x * 23))
        line?.setAttribute('y2', String(36 - v.y * 23))
        document
          .getElementById('letter-' + i)
          ?.setAttribute('transform', `translate(${36 + v.x * 30} ${36 - v.y * 30})`)
      })
    }
  }, -2)
  return (
    <>
      <OrbitControls
        key={d.id + home}
        makeDefault
        enableDamping
        dampingFactor={0.13}
        minDistance={distance * 0.18}
        maxDistance={distance * 2.4}
      />
      <hemisphereLight args={['#f4f8ff', '#b9c9ec', 1.55]} />
      <directionalLight
        castShadow
        position={[4, 9, 6]}
        intensity={2.35}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.00035}
        shadow-normalBias={0.018}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-bottom={-8}
        shadow-camera-top={8}
      />
      <directionalLight position={[-5, 3, -5]} color="#b3dfff" intensity={2.8} />
      <directionalLight position={[-6, 3, 5]} intensity={1} />
      <Viewer.Provider value={{ selected, select, labels, mode }}>
        <d.Scene key={d.id + mode} {...props} />
      </Viewer.Provider>
      {grid && (
        <Grid
          args={[60, 60]}
          position={[0, d.floor, 0]}
          cellSize={0.55}
          cellColor={gridCell}
          cellThickness={0.64}
          sectionSize={2.75}
          sectionColor={gridSection}
          sectionThickness={0.88}
          fadeDistance={distance * 1.75}
          fadeStrength={1.9}
          infiniteGrid
        />
      )}
      <mesh rotation-x={-Math.PI / 2} position-y={d.floor + 0.006} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <shadowMaterial opacity={0.38} transparent />
      </mesh>
    </>
  )
}
const supported = (() => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
})()
export function Viewport(props: Omit<View, 'gridCell' | 'gridSection'>) {
  const { ui, theme } = usePreferences()
  const palette = getComputedStyle(document.documentElement)
  const gridColor = (part: string) => palette.getPropertyValue('--grid-' + part + '-' + theme).trim()
  return supported ? (
    <Canvas
      frameloop="demand"
      shadows
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: props.d.camera, near: 0.035, far: 160 }}
      onPointerMissed={() => props.select('')}
    >
      <Stage {...props} gridCell={gridColor('cell')} gridSection={gridColor('section')} />
    </Canvas>
  ) : (
    <div className="fallback">{ui.fallback}</div>
  )
}
export function Axes() {
  return (
    <svg className="axes" viewBox="0 0 72 72">
      {['var(--axis-x)', 'var(--ok)', 'var(--axis-z)'].map((c, i) => (
        <g key={c}>
          <line id={'axis-' + i} x1="36" y1="36" x2="36" y2="36" strokeWidth="1.8" stroke={c} />
          <text id={'letter-' + i} textAnchor="middle" dy=".34em" fill={c}>
            {'XYZ'[i]}
          </text>
        </g>
      ))}
      <circle cx="36" cy="36" r="3" fill="var(--muted)" />
    </svg>
  )
}
