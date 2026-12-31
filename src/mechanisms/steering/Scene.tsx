import { steeringCopy } from '../../i18n/steeringCopy'
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Shape } from 'three'
import type { SceneProps } from '../../core/types'
import {
  Axle,
  Ball,
  Beam,
  Box,
  C,
  Cylinder,
  Gear,
  Label,
  Mat,
  Part,
  Pin,
  Ring,
  Rod,
  Wheel,
} from '../../core/parts'
import { atPhase, idealAngle, king, pinRadius, rackHalf, rackZ, tieLength, toe } from './model'

const sides = [-1, 1]
const half = Math.PI / 2
function Rack({ real }: { real: boolean }) {
  // Rack recesses at integer pitches match the 12 teeth of the pinion.
  const shape = useMemo(() => {
    const pitch = (2 * Math.PI * pinRadius) / 12
    const s = new Shape()
    s.moveTo(-rackHalf, -0.065)
    for (let i = -6; i < 6; i++) {
      for (const [fraction, h] of [
        [0.27, 0.065],
        [0.36, -0.018],
        [0.64, -0.018],
        [0.73, 0.065],
      ])
        s.lineTo((i + fraction) * pitch, -h)
    }
    s.lineTo(rackHalf, -0.065)
    s.lineTo(rackHalf, -0.27)
    s.lineTo(-rackHalf, -0.27)
    s.closePath()
    return s
  }, [])
  const settings = useMemo(() => ({ depth: 0.32, bevelEnabled: false }), [])
  return (
    <mesh rotation-x={-half} position-y={-0.16} castShadow receiveShadow>
      <extrudeGeometry args={[shape, settings]} />
      <Mat color={real ? C.steel : C.orange} />
    </mesh>
  )
}

export function Scene({ mode, motion, values: v, explode: e }: SceneProps) {
  const real = mode === 'real',
    spindle = useRef<Group>(null!),
    rack = useRef<Group>(null!)
  const hubs = useRef<Group[]>([]),
    rods = useRef<Group[]>([]),
    ideals = useRef<Group[]>([])
  const shaftZ = rackZ - pinRadius,
    guides = !!v.guides,
    ack = real && !!v.ack
  useFrame(() => {
    const state = atPhase(v, motion.current.phase)
    spindle.current.rotation.y = state.phi
    rack.current.position.x = state.slide
    ;[state.left, state.right].forEach((link, j) => {
      hubs.current[j].rotation.y = link.angle
      rods.current[j].rotation.y = link.rodYaw
      rods.current[j].position.x = link.rack + sides[j] * e * 0.5
      if (ack) ideals.current[j].rotation.y = idealAngle(sides[j], state.radius, Math.sign(state.phi))
    })
  })
  return (
    <group position-y={-0.22} scale={1 / (1 + 0.27 * e)}>
      <Part id="base">
        <group position-y={-0.45 - 0.48 * e}>
          {real ? (
            <Box size={[king * 2, 0.29, 0.42]} color={C.dark} />
          ) : (
            <Beam holes={17} pitch={king / 8} depth={0.42} width={0.38} color={C.navy} />
          )}
          <Box size={[1.18, 0.23, 1.64]} at={[0, 0, 0.81]} color={real ? C.dark : C.blue} />
          <Ring axis="y" at={[0, 0.151, shaftZ]} r={0.25} inner={0.123} length={0.17} color={C.silver} />
          <Box size={[2.18, 0.12, 0.39]} at={[0, 0.217, rackZ + 0.125]} color={C.dark} />
          <Box size={[2.18, 0.235, 0.12]} at={[0, 0.365, rackZ + 0.345]} color={real ? C.dark : C.blue} />
          {sides.map((s) => (
            <Pin key={s} axis="y" at={[s * king, 0.27, 0]} length={1.04} r={0.118} color={C.steel} />
          ))}
        </group>
      </Part>
      <group ref={spindle} position-z={shaftZ}>
        <Part id="input">
          <Axle
            axis="y"
            at={[0, 0.85 + e * 0.48, 0]}
            r={0.105}
            length={2.5}
            color={real ? C.silver : C.red}
          />
          {[0.29, 1.78].map((y) => (
            <Cylinder key={y} at={[0, y + e * 0.48, 0]} r={0.174} length={0.2} color={C.dark} />
          ))}
          <group position-y={2.04 + e}>
            {real ? (
              <>
                <Ring axis="y" r={0.824} inner={0.69} length={0.135} color={C.black} />
                {[0, Math.PI, half].map((a) => (
                  <group key={a} rotation-y={a}>
                    <Box at={[0.41, 0, 0]} size={[0.66, 0.096, 0.118]} color={C.steel} />
                  </group>
                ))}
              </>
            ) : (
              <Gear axis="y" r={0.66} teeth={16} length={0.31} color="#566579" />
            )}
            <Cylinder length={0.342} r={0.21} color={C.dark} />
            <Box at={[0, 0.172, -0.424]} size={[0.07, 0.034, 0.4]} color={C.orange} />
          </group>
        </Part>
        <Part id="pinion">
          <Gear axis="y" r={pinRadius} length={0.31} teeth={12} color={real ? C.silver : C.gold} />
          <Box at={[0.25, 0.16, 0]} size={[0.204, 0.02, 0.04]} color={C.red} />
        </Part>
      </group>
      <Part id="rack">
        <group ref={rack} position-z={rackZ + 0.68 * e}>
          <Rack real={real} />
          {sides.map((s) => (
            <Pin key={s} axis="y" at={[s * rackHalf, 0.09, 0]} r={0.1} length={0.48} color={C.dark} />
          ))}
        </group>
      </Part>
      {sides.map((s, j) => (
        <group key={s}>
          <group
            ref={(g) => {
              hubs.current[j] = g!
            }}
            position={[s * (king + 0.65 * e), 0, 0]}
          >
            <Part id="hub">
              <Cylinder r={0.238} length={0.55} color={C.dark} />
              <Cylinder r={0.186} length={0.725} axis="x" at={[s * 0.42, 0, 0]} color={C.steel} />
              <Rod a={[0, 0, 0]} b={[-s * toe, 0, rackZ]} r={0.15} color={real ? C.dark : C.blue} />
              <Pin at={[-s * toe, 0.124, rackZ]} axis="y" r={0.1} length={0.445} color={C.silver} />
            </Part>
            <Part id="wheel">
              <Wheel r={1.29} width={0.99} at={[s * (0.829 + 0.6 * e), 0, 0]} />
            </Part>
            {guides && (
              <Box at={[s * 0.829, -1.277, 0]} size={[0.042, 0.02, 5.38]} color={s < 0 ? C.cyan : C.orange} />
            )}
          </group>
          {ack && (
            <group
              ref={(g) => {
                ideals.current[j] = g!
              }}
              position={[s * king, -1.261, 0]}
            >
              {Array.from({ length: 16 }, (_, k) => (
                <Box
                  key={k}
                  at={[s * 0.829, 0, (k - 7.5) * 0.365]}
                  size={[0.042, 0.021, 0.18]}
                  color={C.green}
                />
              ))}
            </group>
          )}
          <Part id="tie">
            <group
              ref={(g) => {
                rods.current[j] = g!
              }}
              position={[0, 0.254 + 0.52 * e, rackZ]}
            >
              <Cylinder
                axis="x"
                r={0.082}
                length={tieLength}
                at={[tieLength / 2, 0, 0]}
                color={real ? C.steel : C.yellow}
              />
              <Cylinder
                axis="x"
                r={0.106}
                length={0.565}
                at={[tieLength / 2, 0, 0]}
                color={real ? C.dark : C.gold}
              />
              {[0, tieLength].map((x) => (
                <Ball key={x} at={[x, 0, 0]} r={0.16} color={real ? C.steel : C.black} />
              ))}
            </group>
          </Part>
        </group>
      ))}
      <Label
        at={[0, 2.14 + e, shaftZ]}
        text={real ? steeringCopy.steeringWheel : steeringCopy.roofGear}
        dx={56}
        dy={-83}
        id="input"
      />
      <Label at={[-0.26, 0.12, shaftZ]} text={steeringCopy.inputLinks} dx={-85} dy={-78} id="pinion" />
      <Label
        at={[0.13, 0.01, rackZ + 0.26 + 0.68 * e]}
        text={steeringCopy.rack}
        dx={25}
        dy={83}
        color={C.orange}
        id="rack"
      />
      <Label at={[-2.24, 0.25 + 0.52 * e, rackZ]} text={steeringCopy.tieRod} dx={-35} dy={74} id="tie" />
      <Label at={[king + e * 0.65, 0.22, 0.07]} text={steeringCopy.hub} dx={-45} dy={-101} id="hub" />
    </group>
  )
}
