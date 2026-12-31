import { suspensionCopy } from '../../i18n/suspensionCopy'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import { Beam, Box, Ball, Cylinder, Pin, Wheel, Spring, Rod, Label, C, Part } from '../../core/parts'
import type { SceneProps } from '../../core/types'
import { compression, linkage, lower, lever, mount, pivot, pushLength, twistAngle, upright } from './model'

const track = 1.3,
  wheelbase = 2.12,
  sideOffset = 0.49
const marks = 12,
  markLength = 1.98 / marks
function align(ref: Group, x0: number, y0: number, x1: number, y1: number, stretch = true) {
  ref.position.set((x0 + x1) / 2, (y0 + y1) / 2, sideOffset)
  ref.rotation.z = Math.atan2(x0 - x1, y1 - y0)
  if (stretch) ref.scale.y = Math.hypot(x0 - x1, y0 - y1)
}
function Corner({ i, mode, values: v, motion, explode: e }: SceneProps & { i: number }) {
  const real = mode === 'real',
    front = i < 2,
    side = i % 2 ? 1 : -1
  const lowerArm = useRef<Group>(null!),
    upperArm = useRef<Group>(null!),
    uprightRef = useRef<Group>(null!)
  const rocker = useRef<Group>(null!),
    push = useRef<Group>(null!),
    spring = useRef<Group>(null!)
  const stripe = useRef<Group[]>([])
  const road = useRef<Group>(null!)
  const fixedX = front ? mount : 0.36,
    upper = real ? 1.5 : lower
  useFrame(() => {
    const a = linkage(compression(v, mode, motion.current.phase, i), real)
    upperArm.current.rotation.z = a.beta
    lowerArm.current.rotation.z = a.alpha
    uprightRef.current.position.set(a.x + e * 0.26, a.y, 0)
    uprightRef.current.rotation.z = a.camber
    // Contact plane follows the tire in a chassis-fixed reference frame.
    road.current.position.set(
      a.x + 0.69 + e * 0.8,
      a.y + 0.425 * Math.cos(a.camber) + 0.69 * Math.sin(a.camber) - 1.202,
      0,
    )
    if (real) {
      rocker.current.rotation.z = a.theta
      stripe.current.forEach((section, j) => {
        section.rotation.z = twistAngle(a.theta, j / (marks - 1))
      })
      align(push.current, a.footX, a.footY, a.tipX, a.tipY, false)
      align(spring.current, -1.18, pivot + 0.5, -0.5 * Math.sin(a.theta), pivot + 0.5 * Math.cos(a.theta))
    } else align(spring.current, a.footX, a.footY, fixedX, 1.035)
  })
  return (
    <group
      position={[side * (track + e * 0.74), 0, front ? wheelbase : -wheelbase]}
      scale={[side, 1, front ? 1 : -1]}
    >
      <Part id="arms">
        {[false, true].map((top) => {
          const length = top ? upper : lower
          return (
            <group
              key={String(top)}
              ref={top ? upperArm : lowerArm}
              position={[lower - length, top ? 0.425 + e * 0.35 : -0.425 - e * 0.26, 0]}
            >
              {real
                ? [-1, 1].map((s) => (
                    <Rod
                      key={s}
                      a={[0, 0, s * 0.32]}
                      b={[length, 0, 0]}
                      r={0.088}
                      color={top ? C.steel : C.dark}
                    />
                  ))
                : [-1, 1].map((s) => (
                    <Beam
                      key={s}
                      at={[length * 0.5, 0, s * 0.205]}
                      holes={6}
                      pitch={length / 5}
                      depth={0.162}
                      width={0.285}
                      color={top ? C.blue : C.navy}
                    />
                  ))}
              {[0, length].map((x) => (
                <Pin
                  key={x}
                  at={[x, 0, 0]}
                  axis="z"
                  r={0.085}
                  length={0.78}
                  color={real ? C.dark : C.steel}
                />
              ))}
              {!top && <Pin at={[mount, 0, 0.199]} axis="z" length={0.685} r={0.083} color={C.steel} />}
            </group>
          )
        })}
      </Part>
      <group ref={uprightRef}>
        <Part id="hub">
          <Box size={[0.245, upright, 0.225]} at={[0, upright / 2, 0]} color={real ? C.silver : C.dark} />
          <Cylinder at={[0.21, upright / 2, 0]} axis="x" length={0.58} r={0.188} color={C.steel} />
          <Cylinder at={[0.25, upright / 2, 0]} axis="x" length={0.13} r={0.29} color={C.dark} />
        </Part>
        <Part id="wheel">
          <Wheel r={1.13} width={front ? 0.745 : 0.884} at={[0.69 + e * 0.55, upright / 2, 0]} />
        </Part>
      </group>
      <Part id="mount">
        <group position-x={-0.24 * e}>
          <Box size={[0.2, 1.52, 0.67]} at={[0, 0.175, 0]} color={real ? C.dark : '#4a586b'} />
          {real ? (
            <>
              <Box at={[0.15, 0.425, 0]} size={[0.39, 0.17, 0.59]} color={C.dark} />
              <Rod a={[0, 0.79, 0.22]} b={[-1.18, 1.29, 0.49]} r={0.085} color={C.dark} />
            </>
          ) : (
            <>
              <Beam
                holes={front ? 5 : 2}
                pitch={front ? 0.3 : 0.36}
                width={0.28}
                depth={0.21}
                at={[fixedX / 2, 1.035, 0.173]}
                color={C.navy}
              />
              <Pin axis="z" at={[fixedX, 1.035, 0.282]} r={0.074} length={0.59} color={C.steel} />
              <Rod a={[0, 0.465, 0]} b={[0, 1.035, 0.17]} color={C.steel} r={0.116} />
            </>
          )}
        </group>
      </Part>
      <Part id="spring">
        <group position-z={e * 0.7}>
          <group ref={spring}>
            <Cylinder length={0.93} r={0.064} color={C.silver} />
            <Cylinder at={[0, 0.173, 0]} length={0.44} r={0.103} color={real ? C.dark : C.black} />
            <Spring
              a={[0, -0.365, 0]}
              b={[0, 0.365, 0]}
              turns={7}
              wire={0.03}
              r={0.144}
              color={real ? C.orange : front ? C.silver : C.yellow}
            />
            {[-1, 1].map((s) => (
              <group key={s}>
                <Cylinder at={[0, s * 0.367, 0]} r={0.177} length={0.061} color={real ? C.silver : C.dark} />
                <Ball at={[0, s * 0.5, 0]} r={0.086} color={real ? C.steel : C.black} />
              </group>
            ))}
          </group>
        </group>
      </Part>
      {real && (
        <>
          <Part id="pushrod">
            <group position-z={e * 0.41}>
              <group ref={push}>
                <Cylinder length={pushLength} r={0.063} color={C.orange} />
                {[-1, 1].map((s) => (
                  <Ball key={s} r={0.11} at={[0, (s * pushLength) / 2, 0]} color={C.silver} />
                ))}
              </group>
            </group>
          </Part>
          <group ref={rocker} position={[0, pivot, sideOffset + e * 0.37]}>
            <Part id="rocker">
              <Rod a={[0, 0, 0]} b={[0, 0.5, 0]} r={0.104} color={C.blue} />
              <Rod a={[0, 0, 0]} b={[lever, 0, 0]} r={0.104} color={C.blue} />
              <Pin axis="z" r={0.115} length={0.32} color={C.dark} />
            </Part>
          </group>
          <Part id="torsion">
            <group position={[0, pivot, sideOffset + e * 0.37]}>
              <Cylinder at={[0, 0, -1.12]} axis="z" r={0.095} length={2.24} color={C.silver} />
              {Array.from({ length: marks }, (_, j) => (
                <group
                  key={j}
                  position-z={-0.16 - (j + 0.5) * markLength}
                  ref={(node) => {
                    stripe.current[j] = node!
                  }}
                >
                  <Box
                    at={[0, 0.094, 0]}
                    size={[0.033, 0.019, markLength + 0.006]}
                    round={0.002}
                    color={C.orange}
                  />
                </group>
              ))}
            </group>
          </Part>
          <Part id="mount">
            <Box size={[0.29, 0.89, 0.22]} at={[0, 0.39, -1.75]} color={C.dark} />
          </Part>
        </>
      )}
      <group ref={road}>
        <Part id="road">
          <Box size={[1.23, 0.134, 1.4]} color="#37475b" />
          {[-1, 1].map((s) => (
            <Box
              key={s}
              at={[0, 0, s * 0.7]}
              size={[1.11, 0.049, 0.027]}
              color={v.wheel === i || (v.wheel === 4 && i < 2) ? C.orange : C.cyan}
            />
          ))}
        </Part>
      </group>
      {i === 0 && (
        <Label
          at={real ? [-0.61, 1.285, 0.49] : [1.2, 0.67, 0.49]}
          id="spring"
          text={real ? suspensionCopy.inboardSpring : suspensionCopy.frontSpring}
          dx={-33}
          dy={-88}
          color={C.orange}
        />
      )}
      {i === 1 && <Label at={[1.38, 0.35, 0]} id="arms" text={suspensionCopy.controlArm} dx={12} dy={-91} />}
      {i === 2 && (
        <Label
          at={real ? [0, 0.79, 0.49] : [0.5, 0.96, 0.49]}
          id={real ? 'rocker' : 'spring'}
          text={real ? suspensionCopy.rocker : suspensionCopy.rearSpring}
          dx={-33}
          dy={-52}
        />
      )}
      {i === 3 && (
        <Label
          at={real ? [0, 0.79, -1.21] : [2.49, 1.04, 0]}
          id={real ? 'torsion' : 'wheel'}
          text={real ? suspensionCopy.torsionBar : suspensionCopy.rearWheel}
          dx={31}
          dy={-58}
        />
      )}
    </group>
  )
}
export function Scene(props: SceneProps) {
  const real = props.mode === 'real'
  return (
    <group scale={1 / (1 + props.explode * 0.31)}>
      <Part id="mount">
        {[-1, 1].map((s) => (
          <group key={s}>
            {real ? (
              <Box at={[s * track, 0, 0]} size={[0.286, 0.391, 4.62]} color={C.dark} />
            ) : (
              <Beam
                at={[s * track, 0, 0]}
                rot={[0, Math.PI / 2, 0]}
                holes={13}
                pitch={wheelbase / 6}
                width={0.33}
                depth={0.32}
                color={C.blue}
              />
            )}
            <Box
              size={[track * 2, 0.28, 0.31]}
              at={[0, -0.275, s * wheelbase]}
              color={real ? C.steel : C.navy}
            />
          </group>
        ))}
      </Part>
      {[0, 1, 2, 3].map((i) => (
        <Corner key={i} i={i} {...props} />
      ))}
    </group>
  )
}
