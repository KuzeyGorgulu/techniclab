import type { Mode, Values } from '../../core/types'
export const ratio = (m: Mode) => (m === 'technic' ? 28 / 20 : 44 / 12)
export function differential(carrier: number, delta: number, driveRatio = 28 / 20) {
  return {
    left: carrier - delta,
    right: carrier + delta,
    carrier,
    pinion: carrier * driveRatio,
    difference: delta * 2,
  }
}
export function speeds(v: Values, m: Mode) {
  const i = ratio(m)
  return differential(m === 'technic' ? v.rpm : v.rpm / i, v.split / 2, i)
}
export function adjust(v: Values, key: string, m: Mode) {
  const c = speeds(v, m).carrier
  if (key === 'radius' || key === 'turn' || key === 'mode') {
    v.split = Math.round(((v.turn - 1) * Math.abs(c) * 1.66) / v.radius)
  } else if (key === 'split' || key === 'rpm') {
    v.turn = 1 + Math.sign(v.split)
    if (v.split !== 0)
      v.radius = Math.max(1, Math.min(60, Math.round(Math.abs((c * 1.66) / v.split) * 10) / 10))
  }
  return v
}
