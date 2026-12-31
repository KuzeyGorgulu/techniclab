import type { Message } from '../../i18n/messages'
import { wingCopy } from '../../i18n/wingCopy'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { CatmullRomCurve3, Group, Shape, Vector3 } from 'three'
import { Axle, Beam, Box, C, Cylinder, Label, Mat, Part, Pin, Rod } from '../../core/parts'
import { radians } from '../../core/motion'
import type { SceneProps } from '../../core/types'
import { arm, crank, mechanism, pivot, realPose, span } from './model'

const sides = [-1, 1]
const mid = (pivot.rear + pivot.aft) / 2
function Blade({ real }: { real: boolean }) {
  const profile = useMemo(() => {
    const shape = new Shape()
    shape.moveTo(-0.84, 0)
    shape.bezierCurveTo(-0.82, -0.24, -0.16, -0.19, 0.91, 0.09)
    shape.lineTo(0.91, 0.14)
    shape.bezierCurveTo(0.13, 0.025, -0.82, 0.23, -0.84, 0)
    return shape
  }, [])
  const setting = useMemo(
    () => ({ depth: 5.9, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }),
    [],
  )
  return (
    <Part id="blade">
      {real ? (
        <mesh position-z={-2.95} castShadow receiveShadow>
          <extrudeGeometry args={[profile, setting]} />
          <Mat color="#3d6c9e" metal={0.55} />
        </mesh>
      ) : (
        <>
          <Box size={[1.56, 0.22, 5.85]} round={0.1} color={C.navy} />
          <Box at={[0.73, 0.055, 0]} size={[0.23, 0.19, 5.85]} color={C.blue} />
          {sides.map((s) => (
            <Box key={s} at={[0, 0.11, s * 0.34]} size={[1.36, 0.025, 0.42]} color="#eaf5ff" />
          ))}
        </>
      )}
      {sides.map((s) => (
        <group key={s} position-z={s * 2.95}>
          <Box size={[1.75, 0.36, 0.13]} round={0.055} color={real ? C.black : C.navy} />
          <Box at={[0.46, 0.18, 0]} size={[0.72, 0.06, 0.134]} color={real ? C.orange : C.blue} />
          {!real && <Pin at={[-0.46, 0.01, s * 0.065]} r={0.074} length={0.04} color={C.black} />}
        </group>
      ))}
      <Label id="blade" at={[0, 0.115, -1.12]} text={wingCopy.rearWing} dx={-30} dy={-53} />
    </Part>
  )
}

function Linkage({ values: v, motion, explode: e }: SceneProps) {
  const input = useRef<Group>(null!),
    rod = useRef<Group>(null!),
    wing = useRef<Group>(null!)
  const arms = useRef<Group[]>([])
  useFrame(() => {
    const m = mechanism(v.position, motion.current.phase)
    input.current.rotation.z = m.lever
    rod.current.position.set(pivot.front + m.pinX, pivot.y + m.pinY + 0.55 * e, 0.32 + e * 0.72)
    wing.current.position.set(mid + m.dx, pivot.y + m.dy + e * 1.1, 0)
    arms.current.forEach((g, i) => {
      g.rotation.z = i ? m.rocker : m.lever
    })
  }, -1)
  return (
    <>
      <Part id="base">
        {sides.map((s) => (
          <group key={s}>
            <Beam
              at={[0.025, pivot.y - 0.38, s * 0.6]}
              holes={17}
              pitch={0.45}
              width={0.4}
              depth={0.28}
              color={C.navy}
            />
            {[pivot.front, pivot.rear, pivot.aft].map((x) => (
              <group key={x}>
                <Beam
                  at={[x, pivot.y - 0.19, s * 0.6]}
                  rot={[0, 0, Math.PI / 2]}
                  holes={2}
                  pitch={0.38}
                  width={0.33}
                  depth={0.24}
                  color={C.steel}
                />
                <Pin at={[x, pivot.y - 0.38, s * 0.71]} r={0.084} length={0.34} color={C.blue} />
              </group>
            ))}
          </group>
        ))}
        {[pivot.front, pivot.rear, pivot.aft].map((x) => (
          <Axle key={x} axis="z" at={[x, pivot.y, 0]} r={0.096} length={x < 0 ? 1.72 : 2.88} color={C.dark} />
        ))}
        {[-2.2, 0.93].map((x) => (
          <Beam
            key={x}
            holes={4}
            pitch={0.4}
            at={[x, -1.52, 0]}
            rot={[0, Math.PI / 2, 0]}
            width={0.29}
            color={C.black}
          />
        ))}
      </Part>
      <Part id="lever">
        <group position={[pivot.front - e * 0.74, pivot.y, 0]} ref={input}>
          <Beam holes={6} pitch={crank / 2} width={0.32} at={[0.85, 0, 0]} color={C.dark} />
          <Cylinder axis="x" at={[1.77, 0, 0]} r={0.195} length={0.92} color={C.red} />
          <Cylinder axis="x" at={[1.34, 0, 0]} r={0.216} length={0.105} color="#ae1924" />
          <Pin at={[crank, 0, 0.15]} length={0.63} r={0.087} color={C.yellow} />
          <Label at={[2.01, 0, 0]} text={wingCopy.redLever} id="lever" dx={31} dy={-58} color={C.orange} />
        </group>
      </Part>
      <Part id="rod">
        <group ref={rod}>
          <Beam holes={13} pitch={span / 12} width={0.31} depth={0.23} at={[span / 2, 0, 0]} color={C.gold} />
          <Label at={[span * 0.44, 0, 0.12]} text={wingCopy.connectingLink} id="rod" dx={-29} dy={-74} />
        </group>
      </Part>
      <Part id="rocker">
        <group
          ref={(g) => {
            arms.current[0] = g!
          }}
          position={[pivot.rear, pivot.y, 0]}
        >
          <Beam holes={3} pitch={crank / 2} width={0.32} at={[crank / 2, 0, 0]} color={C.blue} />
          <Pin at={[crank, 0, 0.15]} length={0.63} r={0.087} color={C.yellow} />
        </group>
        {[pivot.rear, pivot.aft].map((x, j) =>
          sides.map((s, k) => (
            <group
              key={x + ':' + s}
              ref={(g) => {
                arms.current[1 + j * 2 + k] = g!
              }}
              position={[x, pivot.y, s * (1.16 + e * 0.49)]}
            >
              <Beam holes={5} pitch={arm / 4} width={0.34} at={[arm / 2, 0, 0]} color={j ? C.dark : C.blue} />
              <Pin at={[arm, 0, 0]} length={0.69} r={0.088} color={C.blue} />
              <Pin r={0.086} length={0.39} color={C.black} />
              {!!j && s === 1 && (
                <Label at={[arm / 2, 0, 0.16]} text={wingCopy.liftArm} dx={40} dy={53} id="rocker" />
              )}
            </group>
          )),
        )}
      </Part>
      <group ref={wing}>
        <Part id="rocker">
          {sides.map((s) => (
            <Box key={s} at={[0, 0.061, 0.87 * s]} size={[1.38, 0.39, 0.25]} color={C.steel} />
          ))}
        </Part>
        <group position-y={0.34} rotation-z={0.053}>
          <Blade real={false} />
        </group>
      </group>
    </>
  )
}

function Force({ color, text, down = false }: { color: string; text: Message; down?: boolean }) {
  return (
    <group rotation-z={down ? Math.PI : -Math.PI / 2}>
      <Cylinder at={[0, 0.51, 0]} r={0.048} length={1.02} color={color} />
      <mesh position-y={1.07}>
        <coneGeometry args={[0.136, 0.34, 18]} />
        <Mat color={color} />
      </mesh>
      <Label
        at={[0, 1.23, 0]}
        text={text}
        dx={down ? 32 : 17}
        dy={down ? 33 : -37}
        color={color}
        id="forces"
      />
    </group>
  )
}

function Flow({ motion, values: v }: SceneProps) {
  const streams = useMemo(
    () =>
      [-2.1, -1, 0, 1.1, 2.1].map(
        (z) =>
          new CatmullRomCurve3([
            new Vector3(-5.2, 0.12, z),
            new Vector3(-2.5, 0.22, z),
            new Vector3(0.76, 0.49, z),
            new Vector3(2.66, 1.12, z),
            new Vector3(4.65, 1.46, z),
          ]),
      ),
    [],
  )
  const balls = useRef<Group[]>([])
  const layer = useRef<Group>(null!)
  useFrame(() => {
    const { height, angle } = realPose(v, motion.current.phase)
    layer.current.position.y = height
    layer.current.scale.y = 0.6 + angle * 0.019
    balls.current.forEach((b, i) => {
      const path = streams[Math.floor(i / 4)]
      const t = ((motion.current.time * v.speed) / 800 + i * 0.25 + Math.floor(i / 4) * 0.13) % 1
      path.getPoint(t, b.position)
    })
  }, -1)
  return (
    <group ref={layer}>
      <Part id="flow">
        {streams.map((path, i) => (
          <group key={i}>
            <mesh>
              <tubeGeometry args={[path, 40, 0.013, 6, false]} />
              <Mat color={C.cyan} opacity={0.48} />
            </mesh>
            {[0, 1, 2, 3].map((j) => (
              <group
                key={j}
                ref={(g) => {
                  balls.current[4 * i + j] = g!
                }}
              >
                <mesh>
                  <sphereGeometry args={[0.051, 10, 8]} />
                  <Mat color="#9fecff" />
                </mesh>
              </group>
            ))}
          </group>
        ))}
      </Part>
    </group>
  )
}
function Actuators(props: SceneProps) {
  const { values: v, explode: e, motion } = props
  const shafts = useRef<Group>(null!),
    wing = useRef<Group>(null!)
  const drag = useRef<Group>(null!),
    down = useRef<Group>(null!)
  useFrame(() => {
    const p = realPose(v, motion.current.phase)
    shafts.current.position.y = p.height
    wing.current.rotation.z = p.angle * radians
    drag.current.scale.x = p.dragIndex * 0.49
    down.current.scale.y = -p.downY * 1.36
    drag.current.visible = down.current.visible = v.speed > 0
  }, -1)
  return (
    <>
      <Part id="base">
        <Box at={[-0.45, -1.15, 0]} size={[5.2, 0.34, 3.9]} round={0.16} color={C.dark} />
        {sides.map((s) => (
          <group key={s}>
            <Box at={[-0.21, -0.88, 1.84 * s]} size={[5.17, 0.24, 0.21]} color={C.navy} />
            <Rod a={[-2, -0.96, 1.32 * s]} b={[0.85, -0.3, 1.32 * s]} color={C.steel} r={0.12} />
            <Box at={[0.84, -0.84, 1.32 * s]} size={[0.62, 0.33, 0.64]} color={C.black} />
          </group>
        ))}
      </Part>
      <Part id="actuator">
        {sides.map((s) => (
          <group key={s} position={[0.84, -0.57, 1.32 * s]}>
            <Cylinder length={1.29} r={0.26} color={C.steel} />
            <Cylinder length={0.15} r={0.31} at={[0, 0.42, 0]} color={C.dark} />
          </group>
        ))}
      </Part>
      <group ref={shafts}>
        <Part id="actuator">
          {sides.map((s) => (
            <group key={s} position={[0.84, 0, 1.32 * s]}>
              <Cylinder length={1.32} r={0.144} at={[0, -0.66, 0]} color={C.silver} />
              <Cylinder axis="z" r={0.17} length={0.55} color={C.dark} />
              <Cylinder axis="z" r={0.093} length={0.61} color={C.orange} />
            </group>
          ))}
          <Label at={[0.84, -0.47, 1.32]} text={wingCopy.actuator} dx={-35} dy={60} id="actuator" />
        </Part>
        <group position={[0.84, e * 0.9, 0]} ref={wing}>
          <group position={[0.5, 0.19, 0]}>
            <Blade real />
          </group>
        </group>
        <Part id="forces">
          <group ref={drag} position={[1.46, 0.22, 2.32]}>
            <Force color={C.orange} text={wingCopy.drag} />
          </group>
          <group ref={down} position={[1.46, 0.22, 2.32]}>
            <Force color={C.cyan} text={wingCopy.downforce} down />
          </group>
        </Part>
      </group>
      {Boolean(v.flow) && v.speed > 0 && <Flow {...props} />}
    </>
  )
}

export function Scene(props: SceneProps) {
  return (
    <group scale={1 / (1 + 0.21 * props.explode)}>
      {props.mode === 'technic' ? <Linkage {...props} /> : <Actuators {...props} />}
    </group>
  )
}
