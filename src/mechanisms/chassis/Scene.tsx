import { chassisCopy } from '../../i18n/chassisCopy'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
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
  Spring,
  Wheel,
} from '../../core/parts'
import { assembly, axleX, partitions, splice, wheelZ } from './model'

const sides = [-1, 1]
const half = Math.PI / 2
const rail = 1.13
type ModuleProps = { real: boolean; active: boolean; e: number; alpha: number }
function Center({ real, active, e, alpha }: ModuleProps) {
  return (
    <group>
      <Part id="center" active={active}>
        {real ? (
          <Box size={[3.7, 0.19, 2.5]} at={[0, -0.48, 0]} color="#303942" />
        ) : (
          [-1.6, -0.16, 1.56].map((x) => (
            <Beam
              key={x}
              at={[x, -0.49, 0]}
              rot={[0, half, 0]}
              holes={7}
              pitch={rail / 3}
              width={0.27}
              color={C.dark}
            />
          ))
        )}
        {sides.map((s) => (
          <group key={s}>
            {real ? (
              <Box size={[3.7, 0.7, 0.28]} at={[0, -0.14, s * rail]} color={C.dark} />
            ) : (
              <>
                <Beam at={[0, -0.27, s * rail]} holes={11} pitch={0.338} width={0.31} color={C.navy} />
                <Beam at={[0, 0.085, s * rail]} holes={11} pitch={0.338} width={0.31} color={C.blue} />
                {[-1.35, 0, 1.35].map((x) => (
                  <group key={x}>
                    <Beam
                      holes={2}
                      pitch={0.355}
                      at={[x, -0.092, s * (rail + 0.25)]}
                      rot={[0, 0, half]}
                      width={0.26}
                      depth={0.2}
                      color={C.steel}
                    />
                    {[-0.27, 0.085].map((y) => (
                      <Pin key={y} at={[x, y, (rail + 0.13) * s]} r={0.072} length={0.55} />
                    ))}
                  </group>
                ))}
              </>
            )}
            {real && (
              <>
                <Rod a={[-1.63, 0.18, s * rail]} b={[-0.48, 1.47, s * 0.86]} r={0.08} color={C.silver} />
                <Rod a={[-0.48, 1.47, s * 0.86]} b={[0.69, 1.47, s * 0.86]} r={0.08} color={C.silver} />
                <Rod a={[0.69, 1.47, s * 0.86]} b={[1.48, 0.18, s * rail]} r={0.08} color={C.silver} />
              </>
            )}
          </group>
        ))}
        {real &&
          [-0.48, 0.69].map((x) => <Cylinder key={x} axis="z" length={1.79} r={0.08} at={[x, 1.47, 0]} />)}
        <Label
          id="center"
          at={[0, 0.06, 1.19]}
          text={real ? chassisCopy.monocoque : chassisCopy.centreBeams}
          dx={-32}
          dy={62}
        />
      </Part>
      <Part id="seats">
        {sides.map((s) => (
          <group key={s} position={[0.05, e * 0.56, 0.57 * s]}>
            <Box at={[0, -0.13, 0]} size={[1.06, 0.32, 0.74]} color={C.dark} round={0.12} />
            <Box
              at={[0.53, 0.32, 0]}
              size={[0.22, 1.18, 0.74]}
              rot={[0, 0, -0.22]}
              color={C.black}
              round={0.095}
            />
            <Box at={[0.66, 0.93, 0]} size={[0.26, 0.3, 0.46]} color={C.dark} round={0.095} />
            <Box at={[0.38, 0.39, 0]} size={[0.085, 0.84, 0.47]} rot={[0, 0, -0.22]} color="#505e72" />
          </group>
        ))}
        <Ring axis="x" at={[-0.96, 0.56, 0.57]} length={0.087} r={0.32} inner={0.247} color={C.black} />
        <Rod a={[-1.53, -0.3, 0.57]} b={[-0.96, 0.56, 0.57]} color={C.dark} />
        <Cylinder axis="z" at={[-0.96, 0.56, 0.57]} length={0.53} r={0.044} color={C.dark} />
      </Part>
      {alpha > 0 && (
        <Part id="body">
          <group position-y={e * 0.96}>
            <Box at={[0.12, 1.58, 0]} size={[1.43, 0.15, 1.96]} color={C.blue} opacity={alpha} />
            <Box
              at={[-1.17, 0.975, 0]}
              size={[1.78, 0.08, 2.07]}
              rot={[0, 0, 0.72]}
              color="#addcff"
              opacity={alpha * 0.79}
            />
            {sides.map((s) => (
              <group key={s}>
                <Box at={[0, 0.03, s * 1.46]} size={[3.63, 0.87, 0.2]} color={C.navy} opacity={alpha} />
                <Box
                  at={[0.12, 1.659, s * 0.23]}
                  size={[1.41, 0.028, 0.24]}
                  color={C.silver}
                  opacity={alpha}
                />
                <Box
                  at={[1.29, 1.02, s * 0.94]}
                  size={[1.56, 0.16, 0.24]}
                  rot={[0, 0, -0.83]}
                  color={C.blue}
                  opacity={alpha}
                />
              </group>
            ))}
          </group>
        </Part>
      )}
    </group>
  )
}

function Engine({ real, lift, e }: { real: boolean; lift: number; e: number }) {
  return (
    <group position={[2.45, lift + e * 0.79, 0]}>
      <Part id="engine">
        <Box at={[0, 0.06, 0]} size={[1.24, 0.47, 1.07]} color={C.dark} />
        {sides.map((s) => (
          <group key={s} rotation-x={s * 0.66}>
            {[-0.39, 0, 0.39].map((x) => (
              <group key={x} position={[x, 0, s * 0.12]}>
                <Cylinder
                  at={[0, 0.57, 0]}
                  length={0.67}
                  r={0.194}
                  color={real ? C.steel : '#c3e7fa'}
                  opacity={real ? 1 : 0.34}
                />
                {!real && <Cylinder at={[0, 0.64, 0]} r={0.151} length={0.31} color={C.yellow} />}
              </group>
            ))}
            {real ? (
              <Box at={[0, 0.93, s * 0.12]} size={[1.26, 0.21, 0.48]} color={C.navy} />
            ) : (
              <Beam
                at={[0, 0.92, s * 0.12]}
                holes={4}
                pitch={0.32}
                width={0.21}
                depth={0.32}
                color={C.steel}
              />
            )}
          </group>
        ))}
        <Axle at={[0, 0.03, 0]} length={1.48} r={0.112} color={C.gold} />
        <Label
          at={[0, 0.83, 0.42]}
          text={chassisCopy.v6Engine}
          dx={-14}
          dy={-66}
          color={C.orange}
          id="engine"
        />
      </Part>
    </group>
  )
}
function Subframe({ side, real, active, e, alpha }: ModuleProps & { side: number }) {
  const rear = side > 0
  const id = rear ? 'rear' : 'front'
  const x = side * axleX
  return (
    <group>
      <Part id={id} active={active}>
        {sides.map((s) => (
          <group key={s}>
            {real ? (
              <Box at={[3.35 * side, -0.27, s * rail]} size={[3, 0.25, 0.29]} color={C.steel} />
            ) : (
              <Beam holes={9} pitch={0.338} at={[3.35 * side, -0.27, s * rail]} width={0.31} color={C.navy} />
            )}
            <Box at={[x, 0.07, s * rail]} size={[0.32, 0.9, 0.32]} color={real ? C.steel : C.dark} />
            <Rod a={[x, 0.41, s * rail]} b={[x - side * 0.82, -0.3, s * rail]} color={C.steel} r={0.081} />
          </group>
        ))}
        {[x + side * 0.87, x - side * 0.64].map((q) =>
          real ? (
            <Box key={q} at={[q, -0.31, 0]} size={[0.21, 0.22, 2.4]} color={C.steel} />
          ) : (
            <Beam
              key={q}
              at={[q, -0.49, 0]}
              holes={7}
              pitch={rail / 3}
              width={0.29}
              rot={[0, half, 0]}
              color={C.dark}
            />
          ),
        )}
        <Cylinder axis="z" length={2.44} r={0.085} at={[x, 0.46, 0]} color={C.steel} />
        <Label
          at={[x, 0.43, -0.86]}
          text={rear ? chassisCopy.rearModule : chassisCopy.frontModule}
          dx={rear ? 30 : -30}
          dy={-63}
          id={id}
        />
      </Part>
      <Part id="suspension">
        {sides.map((s) => (
          <group key={s} position-z={e * s * 0.39}>
            {[-0.22, 0.24].map((y) => (
              <group key={y}>
                {sides.map((a) => (
                  <Rod
                    key={a}
                    a={[x + 0.4 * a, y, s * rail]}
                    b={[x, y, 1.82 * s]}
                    r={0.075}
                    color={C.steel}
                  />
                ))}
                <Ball r={0.123} at={[x, y, s * 1.82]} color={C.dark} />
              </group>
            ))}
            <Rod a={[x, -0.22, 1.82 * s]} b={[x, 0.24, 1.82 * s]} r={0.093} color={C.dark} />
            {real ? (
              <>
                <Rod a={[x, -0.2, 1.76 * s]} b={[x, 0.46, s * rail]} color={C.silver} />
                <Spring
                  a={[x, 0.46, s * rail]}
                  b={[x, 0.46, s * 0.36]}
                  turns={7}
                  r={0.106}
                  wire={0.029}
                  color={C.orange}
                />
              </>
            ) : (
              <Spring
                a={[x, 0.46, s * rail]}
                b={[x, -0.21, 1.72 * s]}
                turns={7}
                r={0.111}
                wire={0.034}
                color={C.yellow}
              />
            )}
          </group>
        ))}
      </Part>
      <Part id={rear ? 'drive' : 'steer'}>
        {rear ? (
          <>
            <Gear axis="z" r={0.4} length={0.145} teeth={28} at={[x, 0, -0.29]} color={C.steel} />
            <Cylinder axis="z" at={[x, 0, 0]} r={0.29} length={0.59} color={C.dark} />
            <Axle at={[3.37, 0, 0]} length={0.46} r={0.1} color={C.gold} />
            {real && <Box at={[3.29, 0.02, 0]} size={[0.42, 0.51, 0.82]} color={C.steel} />}
          </>
        ) : (
          <>
            <Box at={[x + 0.32, 0.05, 0]} size={[0.16, 0.17, 2.2]} color={C.steel} />
            {sides.map((s) => (
              <Rod key={s} a={[x + 0.32, 0.05, 1.1 * s]} b={[x, 0, 1.79 * s]} color={C.gold} />
            ))}
          </>
        )}
        <Axle axis="z" at={[x, 0, 0]} r={0.1} length={4.38} color={rear ? C.gold : C.dark} />
      </Part>
      <Part id="wheels">
        {sides.map((s) => (
          <Wheel
            key={s}
            at={[x, 0, s * (wheelZ + e * 0.95)]}
            r={1.015}
            width={rear ? 0.88 : 0.76}
            rot={[0, half, 0]}
          />
        ))}
      </Part>
      {alpha > 0 && (
        <Part id="body">
          <group position-y={e * 0.96}>
            <Box
              at={[side * 3.46, 0.61, 0]}
              size={[3.15, 0.23, 3.37]}
              rot={[0, 0, -side * 0.066]}
              color={C.blue}
              opacity={alpha}
            />
            <Box at={[side * 4.99, 0.1, 0]} size={[0.32, 0.78, 3.85]} color={C.navy} opacity={alpha} />
            {sides.map((s) => (
              <group key={s}>
                <Box
                  at={[side * 3.46, 0.74, s * 0.23]}
                  size={[3.13, 0.028, 0.24]}
                  rot={[0, 0, -side * 0.066]}
                  color={C.silver}
                  opacity={alpha}
                />
                <Box
                  at={[side * 5.14, 0.21, s * 1.43]}
                  size={[0.095, 0.14, 0.66]}
                  color={rear ? C.red : C.silver}
                  opacity={alpha}
                />
              </group>
            ))}
          </group>
        </Part>
      )}
    </group>
  )
}

function Loads({ motion }: SceneProps) {
  const pulses = useRef<Group[]>([])
  useFrame(() => {
    const t = (motion.current.phase / (Math.PI * 2)) % 1
    pulses.current.forEach((g, i) => {
      const x = i < 2 ? -1 : 1,
        z = i % 2 ? -1 : 1
      const approach = Math.min(1, t * 3)
      g.position.set(
        x * axleX * (1 - Math.max(0, (t - 1 / 3) * 1.5)),
        0.55,
        (wheelZ - approach * (wheelZ - rail)) * z,
      )
    })
  })
  return (
    <Part id="load">
      {sides.map((s, i) =>
        sides.map((d, j) => (
          <group key={i + ':' + j}>
            <Rod
              a={[axleX * s, 0.55, wheelZ * d]}
              b={[axleX * s, 0.55, rail * d]}
              color={C.orange}
              r={0.053}
            />
            <Rod a={[axleX * s, 0.55, rail * d]} b={[0, 0.55, rail * d]} color={C.orange} r={0.053} />
            <group
              ref={(g) => {
                pulses.current[i * 2 + j] = g!
              }}
            >
              <Ball r={0.126} color="#fff2b5" />
            </group>
            <mesh position={[1.94 * s, 0.55, d * rail]} rotation-z={s * half}>
              <coneGeometry args={[0.14, 0.32, 16]} />
              <Mat color={C.orange} />
            </mesh>
          </group>
        )),
      )}
    </Part>
  )
}

export function Scene(props: SceneProps) {
  const { mode, values: v, explode: e, motion } = props
  const front = useRef<Group>(null),
    rear = useRef<Group>(null),
    pins = useRef<Group>(null)
  const show = partitions(v.zone)
  const module = { real: mode === 'real', active: !!v.structure, e, alpha: v.opacity / 100 }
  const scale = (v.zone ? 1.39 : 1) / (1 + e * 0.29)
  useFrame(() => {
    const { gap, pinOut } = assembly(v, motion.current.phase)
    if (front.current) front.current.position.x = -(gap + e * 1.23)
    if (rear.current) rear.current.position.x = gap + e * 1.23
    if (pins.current) pins.current.position.y = pinOut * 0.69 + e * 0.96
  }, -1)
  return (
    <group scale={scale}>
      <group position-x={v.zone === 1 ? 3.3 : v.zone === 3 ? -3.3 : 0}>
        {show.front && (
          <group ref={front}>
            <Subframe side={-1} {...module} />
          </group>
        )}
        {show.mid && <Center {...module} />}
        {show.rear && (
          <group ref={rear}>
            <Subframe side={1} {...module} />
            <Engine real={module.real} lift={assembly(v, 0).engineLift} e={e} />
          </group>
        )}
        {!v.zone && (
          <group ref={pins}>
            <Part id="pins">
              {sides.map((s) =>
                sides.map((d) => (
                  <group key={s + ':' + d} position={[s * splice, -0.27, d * (rail + 0.23)]}>
                    {module.real ? (
                      <Box size={[0.67, 0.27, 0.15]} color={C.steel} />
                    ) : (
                      <Beam holes={2} pitch={0.33} width={0.27} depth={0.19} color={C.steel} />
                    )}
                    {sides.map((h) => (
                      <Pin
                        key={h}
                        at={[h * 0.165, 0, -d * 0.12]}
                        length={0.56}
                        r={0.075}
                        color={module.real ? C.dark : C.blue}
                      />
                    ))}
                  </group>
                )),
              )}
            </Part>
          </group>
        )}
        {Boolean(v.loads) && !v.zone && <Loads {...props} />}
      </group>
    </group>
  )
}
