import { clamp } from '../../core/motion'
import type { Values } from '../../core/types'

export const splice = 1.85
export const axleX = 3.74
export const wheelZ = 2.18
export function assembly(v: Values, phase: number) {
  const start = clamp(v.join, 0, 100) / 100
  const joined = v.zone || v.loads ? 1 : (1 + Math.cos(phase - Math.acos(2 * start - 1))) / 2
  const gap = (1 - joined) * 1.55
  // Pins move in only after the rail ends meet.
  return { joined, gap, pinOut: Math.min(1, (1 - joined) * 8), engineLift: clamp(v.lift, 0, 100) * 0.017 }
}
export function partitions(zone: number) {
  return { front: zone === 0 || zone === 1, mid: zone === 0 || zone === 2, rear: zone === 0 || zone === 3 }
}
