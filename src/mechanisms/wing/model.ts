import { clamp, radians } from '../../core/motion'
import type { Values } from '../../core/types'

export const pivot = { front: -3.2, rear: 2.25, aft: 3.3, y: -0.88 }
export const crank = 0.68
export const arm = 1.62
export const span = pivot.rear - pivot.front

// Equal input and output cranks connected by the horizontal coupler form a parallelogram.
export function mechanism(position: number, phase: number) {
  const p = clamp(position, 0, 100) / 100
  const fraction = (1 - Math.cos(phase + Math.acos(1 - 2 * p))) / 2
  const lever = (120 - 60 * fraction) * radians
  const rocker = lever + 38 * radians
  const dx = arm * Math.cos(rocker),
    dy = arm * Math.sin(rocker)
  const pinX = crank * Math.cos(lever),
    pinY = crank * Math.sin(lever)
  return { fraction, lever, rocker, dx, dy, pinX, pinY }
}

export function aero(speed: number, angle: number) {
  const mps = clamp(speed, 0, 340) / 3.6
  const degrees = clamp(angle, 0, 60)
  const q = 0.5 * 1.225 * mps * mps
  const squared = ((mps * 3.6) / 200) ** 2
  // Only V-Max has a verified frontal area and Cd. The dimensionless indices
  // for the other states are deliberately independent of vehicle constants.
  const dragIndex = squared * (1 + 2.1 * Math.sin(degrees * radians) ** 2)
  const downIndex = squared * (0.2 + 0.8 * Math.sin(2.2 * degrees * radians))
  return {
    q,
    dragN: degrees === 0 ? q * 1.779 * 0.388 : null,
    dragIndex,
    downIndex,
    dragX: dragIndex,
    downY: downIndex ? -downIndex : 0,
  }
}

export function realPose(v: Values, phase: number) {
  const m = mechanism(v.position, v.cycle ? phase : 0)
  const angle = v.cycle ? m.fraction * 60 : v.angle
  const lift = Math.min(m.fraction * 3.3, 1)
  const height = 0.11 + lift * 1.08
  return { angle, height, ...aero(v.speed, angle) }
}
