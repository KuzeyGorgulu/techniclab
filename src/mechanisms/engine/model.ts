import type { Mode } from '../../core/types'

// Drawing lengths in scene units. The 90° bank angle and rod ratio are illustrative.
export const radius = 0.65
export const rodLength = 2.32
export const pitch = 1.7
export const bank = Math.PI / 4
export function sliderCrank(theta: number, r: number, l: number) {
  if (![theta, r, l].every(Number.isFinite) || r <= 0 || l <= r) {
    throw new RangeError('Require a finite angle and l > r > 0')
  }
  const transverse = r * Math.sin(theta)
  const along = r * Math.cos(theta)
  const projection = Math.sqrt(l * l - transverse * transverse)
  return { along, transverse, position: along + projection, tilt: Math.atan2(-transverse, projection) }
}

// The manual's step 20 has aligned outer throws and an opposed middle throw.
export const throwOffset = (pair: number, mode: Mode) =>
  bank + (mode === 'real' ? (pair * 2 * Math.PI) / 3 : (pair % 2) * Math.PI)

export function cylinderLayout(index: number, mode: Mode) {
  const pair = index % 3
  const sign = index < 3 ? 1 : -1
  const axis = sign * bank
  return { axis, x: pitch * (1 - pair) + sign * 0.165, offset: throwOffset(pair, mode) - axis }
}
export function cylinderState(phase: number, index: number, mode: Mode) {
  const theta = phase + cylinderLayout(index, mode).offset
  const state = sliderCrank(theta, radius, rodLength)
  const top = Math.abs(Math.sin(theta)) < 1e-6
  const direction = top ? (Math.cos(theta) > 0 ? 'ÜÖN' : 'AÖN') : Math.sin(theta) > 0 ? 'İniyor' : 'Çıkıyor'
  return { ...state, direction, strokeFraction: (state.position - rodLength + radius) / (2 * radius) }
}
