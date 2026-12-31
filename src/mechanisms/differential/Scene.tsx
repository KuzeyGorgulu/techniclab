import { differentialCopy } from '../../i18n/differentialCopy'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import type { SceneProps } from '../../core/types'
import { Axle, Ball, Beam, Box, C, Cylinder, Label, Part, Pin, Ring, Wheel } from '../../core/parts'
import { Bevel } from './Bevel'
import { ratio } from './model'
const half = Math.PI / 2
export function Scene({ mode, motion, values: v, explode: e }: SceneProps) {
  const carrier = useRef<Group>(null!),
    pinion = useRef<Group>(null!),
    spider = useRef<Group>(null!)
  const wheels = useRef<Group[]>([]),
    sides = useRef<Group[]>([])
  const real = mode === 'real',
    i = ratio(mode),
    gold = real ? '#e3ae76' : '#ffcc79',
    blue = real ? C.dark : C.blue
  const highlight = !!v.highlight
  const radius = 1.46,
    pinRadius = radius / i,
    offset = pinRadius - (radius * 20) / 28
  const pinTeeth = real ? 12 : 20
  useFrame(() => {
    const { phase: c, aux: delta } = motion.current
    carrier.current.rotation.x = c
    pinion.current.rotation.z = c * i + Math.PI / pinTeeth
    spider.current.rotation.y = -delta + Math.PI / 12
    for (const [j, s] of [-1, 1].entries()) {
      wheels.current[j].rotation.x = c + s * delta
      sides.current[j].rotation.x = s * delta
    }
  })
  return (
    <group scale={1 / (1 + e * 0.29)}>
      <Part id="frame">
        {[-1, 1].map((s) => (
          <group key={s} position-x={s * (2.55 + e * 0.8)} position-y={-e * 0.9}>
            {real ? (
              <Box at={[0, -0.36, -0.06]} size={[1.7, 0.41, 0.62]} color="#425368" />
            ) : (
              <>
                <Beam holes={6} pitch={0.445} depth={0.44} width={0.43} at={[0, -0.33, 0.1]} color={C.navy} />
                <Beam holes={6} pitch={0.445} depth={0.31} width={0.43} at={[0, 0.33, -0.42]} color={blue} />
                {[-1, 1].map((k) => (
                  <group key={k} position-x={k * 1.1125}>
                    <Beam
                      holes={3}
                      width={0.39}
                      pitch={0.33}
                      depth={0.34}
                      rot={[0, 0, half]}
                      at={[0, 0, 0.38]}
                      color={blue}
                    />
                    {[-1, 1].map((j) => (
                      <Pin
                        key={j}
                        at={[0, j * 0.33, 0.07]}
                        r={0.091}
                        length={1}
                        color={j === 1 ? C.black : C.blue}
                      />
                    ))}
                  </group>
                ))}
              </>
            )}
            <Ring at={[0.45 * s, 0, 0]} r={0.34} inner={0.187} length={0.36} color={C.dark} />
          </group>
        ))}
      </Part>
      {[-1, 1].map((s, j) => (
        <group
          key={s}
          ref={(g) => {
            wheels.current[j] = g!
          }}
        >
          <Part id={j ? 'right' : 'left'}>
            <Wheel at={[s * (4.45 + e * 1.44), 0, 0]} r={1.69} width={1.31} />
            <Cylinder axis="x" length={0.57} at={[s * (3.77 + e * 1.1), 0, 0]} r={0.41} color={C.dark} />
            <Cylinder axis="x" length={0.24} at={[s * (3.46 + e * 1.1), 0, 0]} r={0.29} color={C.silver} />
          </Part>
          <Part id="axle">
            <Axle
              length={2.98}
              r={0.165}
              at={[s * (2.04 + e * 0.92), 0, 0]}
              color={real ? C.silver : '#f2b226'}
            />
            <Ring at={[s * (1.49 + e * 0.94), 0, 0]} length={0.24} r={0.26} inner={0.158} color={C.silver} />
          </Part>
        </group>
      ))}
      <group ref={carrier}>
        <Part id="carrier">
          {[-1, 1].map((s) => (
            <group key={s}>
              <Ring
                at={[s * (0.95 + 0.64 * e), 0, 0]}
                r={0.83}
                inner={0.46}
                length={0.21}
                color={real ? C.steel : '#58677a'}
              />
              <Ring at={[s * (1.15 + 0.64 * e), 0, 0]} r={0.43} inner={0.227} length={0.29} color={C.dark} />
              <Box
                at={[0, s * (0.803 + e * 0.8), 0]}
                size={[1.92, 0.165, 0.37]}
                color={real ? C.steel : '#718298'}
              />
              <Pin axis="y" at={[0, s * (0.818 + e * 0.8), 0]} length={0.17} color={C.dark} />
            </group>
          ))}
          <Axle axis="y" at={[0, 0.52 + e * 0.7, 0]} length={0.61} r={0.085} color={C.steel} />
          <Box at={[0.961, 0.68, 0]} size={[0.232, 0.14, 0.13]} color={C.orange} />
        </Part>
        <Part id="ring" active={highlight}>
          <group position-x={-0.85 * e} rotation-y={-half}>
            <group position-z={-offset}>
              <Bevel
                teeth={real ? 44 : 28}
                r={radius}
                z={pinRadius}
                inside={0.786}
                color={real ? '#acbed2' : '#93a7bc'}
              />
            </group>
            <Ring axis="z" r={1.172} inner={0.741} length={0.175} at={[0, 0, 1.058]} color="#536175" />
            {Array.from({ length: 12 }, (_, j) => (
              <group key={j} rotation-z={(j * Math.PI) / 6}>
                <Pin axis="z" at={[0, 0.933, 1.068]} length={0.185} r={0.06} color={j ? C.dark : C.orange} />
              </group>
            ))}
          </group>
        </Part>
        {[-1, 1].map((s, j) => (
          <group
            key={s}
            position-x={s * 0.37 * e}
            ref={(g) => {
              sides.current[j] = g!
            }}
          >
            <Part id="side" active={highlight}>
              <group rotation-y={s * half}>
                <Bevel color={gold} />
              </group>
              <Ring r={0.374} inner={0.175} length={0.21} at={[s * 0.699, 0, 0]} color={gold} />
            </Part>
            {real && !!v.lsd && (
              <Part id="lsd">
                {[0, 1, 2].map((k) => (
                  <Ring
                    key={k}
                    at={[s * (0.72 + k * 0.084 + e * 0.3), 0, 0]}
                    r={0.486}
                    inner={0.335}
                    length={0.052}
                    color={k === 1 ? C.orange : C.steel}
                  />
                ))}
              </Part>
            )}
          </group>
        ))}
        <group position-y={e * 1.38} ref={spider}>
          <Part id="spider" active={highlight}>
            <group rotation-x={-half}>
              <Bevel color={gold} />
            </group>
            <Cylinder r={0.261} length={0.13} at={[0, 0.66, 0]} color={gold} />
          </Part>
        </group>
      </group>
      <Part id="pinion" active={highlight}>
        <group ref={pinion} position-x={offset} position-z={e * 0.98}>
          <Bevel teeth={pinTeeth} r={pinRadius} z={radius} inside={0.786} color={gold} />
          <Ring axis="z" at={[0, 0, 1.47]} r={real ? 0.295 : 0.785} inner={0.17} length={0.19} color={gold} />
          <Cylinder axis="z" at={[0, 0, 1.638]} r={real ? 0.253 : 0.362} length={0.175} color={gold} />
          {!real &&
            Array.from({ length: 6 }, (_, k) => (
              <group key={k} rotation-z={(k * Math.PI) / 3}>
                <Cylinder axis="z" at={[0, 0.54, 1.569]} r={0.115} length={0.022} color="#785436" />
              </group>
            ))}
          <Axle axis="z" at={[0, 0, 2.24]} r={0.161} length={1.36} color={real ? C.steel : C.red} />
          <Ring axis="z" at={[0, 0, 2.45]} r={0.29} inner={0.163} length={0.35} color={C.dark} />
          <Box at={[0, 0.294, 2.45]} size={[0.055, 0.035, 0.32]} color={C.orange} />
        </group>
      </Part>
      {v.shell > 0 && (
        <Part id="housing">
          <group position-y={-e * 1.6}>
            <Ball r={1.235} opacity={v.shell / 125} color="#98d3fe" />
            {[-1, 1].map((s) => (
              <Ring
                key={s}
                at={[s * 1.29, 0, 0]}
                r={0.669}
                inner={0.48}
                length={0.239}
                color="#afdafb"
                opacity={v.shell / 110}
              />
            ))}
          </group>
        </Part>
      )}
      <Label
        at={[-4.4 - e * 1.44, 1.51, 0]}
        text={differentialCopy.leftWheelLabel}
        dx={30}
        dy={-32}
        id="left"
      />
      <Label
        at={[4.42 + e * 1.44, 1.58, 0]}
        text={differentialCopy.rightWheelLabel}
        dx={-22}
        dy={-40}
        id="right"
      />
      <Label at={[-1.08 - 0.85 * e, 1.345, 0]} text={differentialCopy.ringGear} dx={9} dy={-107} id="ring" />
      <Label at={[0.76 + e * 0.58, 0.61, 0]} text={differentialCopy.carrier} dx={30} dy={-81} id="carrier" />
      <Label
        at={[offset + 0.12, real ? -0.21 : -0.476, 1.58 + e * 0.98]}
        text={differentialCopy.pinion}
        dx={54}
        dy={70}
        id="pinion"
        color={C.orange}
      />
      <Label
        at={[-2.1 - e * 0.92, -0.14, 0.02]}
        text={differentialCopy.halfShaft}
        dx={-47}
        dy={93}
        id="axle"
      />
    </group>
  )
}
