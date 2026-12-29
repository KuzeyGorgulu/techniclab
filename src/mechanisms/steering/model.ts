import { clamp, radians } from '../../core/motion'
import type { Values } from '../../core/types'

// Distances in the linkage are illustrative scene units. All angles here are radians.
export const pinRadius = 0.44,
  rackZ = 1.24,
  rackHalf = 1.42,
  king = 3.25,
  toe = 0.295
export const tieLength = king - rackHalf - toe
const armLength = Math.hypot(toe, rackZ)
export const maxInput = 85
export const rackTravel = (phi: number) => pinRadius * phi

export function steeringLink(side: number, slide: number) {
  const pivot = side * king,
    rack = slide + side * rackHalf
  const dx = rack - pivot,
    d = Math.hypot(dx, rackZ)
  // Intersect the steering-arm and tie-rod circles, retaining the branch from straight ahead.
  const gamma = Math.acos(
    clamp((d * d + armLength * armLength - tieLength * tieLength) / (2 * d * armLength), -1, 1),
  )
  const neutral = Math.atan2(-side * toe, rackZ)
  const angle = Math.atan2(dx, rackZ) + side * gamma - neutral
  const jointX = pivot + armLength * Math.sin(neutral + angle),
    jointZ = armLength * Math.cos(neutral + angle)
  return { pivot, rack, angle, jointX, jointZ, rodYaw: Math.atan2(rackZ - jointZ, jointX - rack) }
}

export function steeringState(degrees: number) {
  const phi = clamp(degrees, -maxInput, maxInput) * radians
  const slide = rackTravel(phi)
  const left = steeringLink(-1, slide),
    right = steeringLink(1, slide)
  const avg = (left.angle + right.angle) / 2
  // Virtual bicycle model using the 2017 reference wheelbase. Null denotes a straight line.
  const radius = Math.abs(avg) < 1e-9 ? null : 2.71 / Math.abs(Math.tan(avg))
  return { phi, slide, left, right, radius }
}
export function idealAngle(side: number, radius: number | null, dir: number) {
  if (radius === null) return 0
  return dir * Math.atan2(2.71, radius + (side * dir * 1.694) / 2)
}
export function fromRadius(radius: number) {
  let lo = 0,
    hi = maxInput
  for (let i = 0; i < 30; i++) {
    const middle = (lo + hi) / 2
    if ((steeringState(middle).radius ?? Infinity) > radius) lo = middle
    else hi = middle
  }
  return hi
}
export function sync(v: Values, key: string) {
  if (key === 'radius') {
    v.input = (v.input < 0 ? -1 : 1) * fromRadius(v.radius)
  }
  v.radius = steeringState(v.input).radius ?? 60
  return v
}
export function atPhase(v: Values, phase: number) {
  const input = clamp(v.input, -maxInput, maxInput)
  return steeringState(maxInput * Math.sin(phase + Math.asin(input / maxInput)))
}
