import { drivetrainCopy } from '../../i18n/drivetrainCopy'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { Axle, Ball, Beam, Box, C, Cylinder, Gear, Label, Part, Pin, Ring } from '../../core/parts'
import { Wheel } from '../../core/parts'
import type { SceneProps } from '../../core/types'
import { Bevel } from '../differential/Bevel'
import { axlePose, fromWheels, inclination, length, support } from './model'

const sides = [-1, 1]
const half = Math.PI / 2

function Race({ real }: { real: boolean }) {
  return (
    <>
      <Ball r={0.258} color={real ? C.steel : C.dark} />
      <Ring axis="x" r={0.283} inner={0.178} length={0.122} color={real ? C.dark : C.steel} />
      {sides.map((s) => (
        <Pin key={s} at={[0, s * 0.244, 0]} r={0.054} axis="y" length={0.046} color={C.orange} />
      ))}
    </>
  )
}

function HalfShaft({ side: s, mode, values: v, motion, explode: e }: SceneProps & { side: number }) {
  const link = useRef<Group>(null!),
    hub = useRef<Group>(null!)
  const shaft = useRef<Group>(null!),
    tyre = useRef<Group>(null!),
    stub = useRef<Group>(null!)
  const flow = useRef<Group>(null!)
  const arms = useRef<(Group | null)[]>([])
  const real = mode === 'real',
    cvOnly = v.isolate === 1
  useFrame(() => {
    const { phase, time } = motion.current
    const p = axlePose(inclination(v, time, s))
    link.current.rotation.z = s * p.beta
    arms.current.forEach((arm) => {
      if (arm) arm.rotation.z = s * p.beta
    })
    hub.current.position.set(s * (p.horizontal + 0.36 * e), p.lift, 0)
    shaft.current.rotation.x = tyre.current.rotation.x = stub.current.rotation.x = phase
    if (flow.current) flow.current.position.x = s * length * (real ? time % 1 : 1 - (time % 1))
  })
  return (
    <group position-x={s * (support + e * 0.72)}>
      <group ref={stub}>
        <Part id="cv">
          <Race real={real} />
          <Axle axis="x" at={[-s * 0.436, 0, 0]} length={0.88} r={0.14} color={real ? C.silver : C.yellow} />
          <Cylinder axis="x" at={[-s * 0.27, 0, 0]} length={0.17} r={0.227} color={C.dark} />
        </Part>
      </group>
      <group ref={link}>
        <group ref={shaft}>
          <Part id="cv">
            <Axle
              at={[(s * length) / 2, 0, 0]}
              length={length}
              r={0.124}
              color={real ? C.steel : '#fab841'}
            />
            <Box size={[length - 0.9, 0.026, 0.064]} at={[(s * length) / 2, 0.125, 0]} color={C.red} />
            {[0, 1].map((k) => (
              <group key={k} position-x={k * s * length}>
                {[0, 1, 2].map((i) => (
                  <Cylinder
                    key={i}
                    axis="x"
                    r={(real ? 0.226 : 0.19) - i * 0.023}
                    length={0.088}
                    color={real ? C.black : C.dark}
                    at={[s * (1 - 2 * k) * (0.214 + i * 0.09), 0, 0]}
                  />
                ))}
              </group>
            ))}
          </Part>
        </group>
        {!!v.flow && v.rpm > 0 && (
          <group ref={flow} position-y={0.29}>
            <Ball r={0.092} color="#ff7929" metal={0} />
          </group>
        )}
        {s === 1 && (
          <Label at={[length / 2, 0.12, 0]} id="cv" text={drivetrainCopy.cvShaft} dx={49} dy={-87} />
        )}
      </group>
      {!cvOnly && (
        <Part id="arms">
          {sides.map((k, i) => (
            <group
              key={k}
              ref={(g) => {
                arms.current[i] = g
              }}
              position={[0, k * (0.561 + 0.45 * e), -0.25]}
            >
              <group position-x={(s * length) / 2}>
                {real ? (
                  <Box size={[length, 0.125, 0.25]} color={C.silver} />
                ) : (
                  <Beam
                    holes={7}
                    pitch={length / 6}
                    width={0.31}
                    depth={0.256}
                    color={k > 0 ? C.blue : C.navy}
                  />
                )}
                {sides.map((j) => (
                  <Pin key={j} at={[(j * length) / 2, 0, 0]} length={0.438} r={0.086} color={C.dark} />
                ))}
              </group>
            </group>
          ))}
          <Box size={[0.205, 1.46, 0.178]} at={[0, 0, -0.48]} color={C.dark} />
          <Ring at={[0, 0, 0]} r={0.352} inner={0.29} length={0.183} color={real ? C.steel : C.dark} />
        </Part>
      )}
      <group ref={hub}>
        <Part id="hub">
          <Ring axis="x" r={0.353} inner={0.292} length={0.146} color={C.dark} />
          {!cvOnly && <Box size={[0.19, 1.4, 0.157]} at={[0, 0, -0.481]} color={C.steel} />}
        </Part>
        <group ref={tyre}>
          <Part id="cv">
            <Race real={real} />
          </Part>
          <Part id="hub">
            <Cylinder axis="x" r={0.223} length={0.55} at={[s * 0.33, 0, 0]} color={C.steel} />
            <Cylinder axis="x" r={0.385} length={0.219} at={[s * 0.472, 0, 0]} color={C.dark} />
          </Part>
          {!cvOnly && (
            <Part id="wheel">
              <Wheel r={1.252} width={1.027} at={[s * (0.99 + 0.71 * e), 0, 0]} />
            </Part>
          )}
        </group>
        {s === -1 && <Label at={[0, 0.29, 0]} id="hub" text={drivetrainCopy.rearHub} dx={-23} dy={-42} />}
      </group>
    </group>
  )
}
function FinalDrive({ mode, explode: e, motion, values: v }: SceneProps) {
  const carrier = useRef<Group>(null!),
    input = useRef<Group>(null!),
    crank = useRef<Group>(null!)
  const flow = useRef<Group>(null!),
    real = mode === 'real'
  const journal = 1.763,
    halfSpan = 0.182
  const shafts = [
    [real ? 0.782 : -0.026, journal - halfSpan],
    [journal + halfSpan, real ? 2.172 : 2.184],
  ]
  useFrame(() => {
    const { phase, time } = motion.current
    const pose = fromWheels(phase, mode)
    carrier.current.rotation.x = phase
    input.current.rotation.z = pose.intermediate + Math.PI / 20
    crank.current.rotation.z = pose.crank
    if (flow.current) {
      const t = real ? 1 - (time % 1) : time % 1
      flow.current.position.set(0.03, 1.15 * Math.min(1, t * 2) + 0.29, 0.25 + t * 2.86)
    }
  })
  return (
    <>
      <group ref={carrier}>
        <Part id="differential">
          <Cylinder axis="x" length={1.37} r={0.494} color={real ? C.dark : '#556b84'} />
          {sides.map((s) => (
            <Ring
              key={s}
              axis="x"
              at={[s * 0.68, 0, 0]}
              r={0.558}
              inner={0.182}
              length={0.131}
              color={C.steel}
            />
          ))}
          {!real && (
            <group rotation-y={-half}>
              <Bevel teeth={28} r={1.015} z={0.725} inside={0.78} color={C.steel} />
              <Ring axis="z" r={0.829} inner={0.482} at={[0, 0, 0.743]} length={0.129} color={C.dark} />
            </group>
          )}
          <Box size={[1.25, 0.052, 0.115]} at={[0, 0.491, 0]} color={C.orange} />
        </Part>
      </group>
      {real ? (
        <Part id="differential">
          <Box size={[1.99, 1.58, 1.58]} round={0.349} color={C.dark} opacity={0.56} />
          {sides.map((s) => (
            <Ring key={s} at={[s * 0.895, 0, 0]} r={0.582} inner={0.25} length={0.195} color={C.steel} />
          ))}
        </Part>
      ) : null}
      <group ref={input} position-z={e * 0.68}>
        <Part id="pinion">
          {!real && (
            <>
              <Bevel teeth={20} r={0.725} z={1.015} inside={0.78} color={C.gold} />
              <Gear teeth={20} axis="z" r={0.725} length={0.235} at={[0, 0, 1.252]} color={C.gold} />
              <Cylinder axis="z" r={0.53} length={0.338} at={[0, 0, 1.063]} color={C.gold} />
            </>
          )}
          <Axle axis="z" at={[0, 0, 1.075]} length={1.132} r={0.135} color={real ? C.silver : C.red} />
          <Cylinder axis="z" at={[0, 0, 1.483]} length={0.132} r={0.197} color={C.dark} />
          <Box size={[0.07, 0.09, 0.293]} at={[0, 0.191, 1.397]} color={C.orange} />
        </Part>
      </group>
      {real && (
        <Part id="transmission">
          <Box size={[1.43, 2.003, 0.974]} at={[0, 0.538, 1.62 + e * 0.86]} round={0.192} color="#516276" />
          {[0, 1, 2, 3, 4].map((i) => (
            <Box key={i} size={[1.5, 0.067, 0.605]} at={[0, i * 0.251, 1.62 + e * 0.86]} color={C.steel} />
          ))}
          <Ring
            axis="z"
            at={[0, 1.16, 2.101 + e * 0.86]}
            r={0.385}
            inner={0.195}
            length={0.181}
            color={C.dark}
          />
        </Part>
      )}
      <group ref={crank} position={[0, 1.16 + e * 0.45, 1.252 + e * 1.08]}>
        <Part id="crank">
          {!real && <Gear axis="z" r={0.435} length={0.243} teeth={12} color={C.dark} />}
          {shafts.map(([start, end]) => (
            <Axle
              key={start}
              axis="z"
              length={end - start}
              r={0.126}
              at={[0, 0, (start + end) / 2]}
              color={real ? C.silver : C.yellow}
            />
          ))}
          {sides.map((s) => (
            <Box
              key={s}
              at={[0, 0.168, journal + s * halfSpan]}
              size={[0.29, 0.644, 0.137]}
              color={real ? C.steel : C.gold}
            />
          ))}
          <Cylinder axis="z" r={0.103} length={2 * halfSpan + 0.062} at={[0, 0.379, journal]} color={C.red} />
        </Part>
      </group>
      {!!v.flow && v.rpm > 0 && (
        <group ref={flow}>
          <Ball r={0.101} color={C.orange} metal={0} />
        </group>
      )}
      <Label
        at={[-0.68, real ? 0.74 : 1.01, 0]}
        id="differential"
        text={drivetrainCopy.differential}
        dx={18}
        dy={-89}
      />
      <Label
        at={[0, 1.16 + e * 0.45, 3.28 + e * 1.08]}
        id="crank"
        text={drivetrainCopy.crankshaft}
        color={C.orange}
        dx={-58}
        dy={78}
      />
      {real ? (
        <Label
          at={[0.6, 0.68, 1.83 + e * 0.86]}
          id="transmission"
          text={drivetrainCopy.label3rdGear1626}
          dx={53}
          dy={79}
        />
      ) : (
        <Label
          at={[0.51, -0.3, 1.29 + e * 0.68]}
          id="pinion"
          text={drivetrainCopy.label20Teeth}
          dx={63}
          dy={48}
        />
      )}
    </>
  )
}
export function Scene(props: SceneProps) {
  const { explode: e, values: v } = props
  return (
    <group
      scale={(v.isolate === 2 ? 1.29 : 1) / (1 + e * 0.29)}
      position={[0, -0.071, v.isolate === 2 ? -1.2 : -0.43]}
    >
      {v.isolate !== 2 && sides.map((s) => <HalfShaft key={s} side={s} {...props} />)}
      {v.isolate !== 1 && <FinalDrive {...props} />}
    </group>
  )
}
