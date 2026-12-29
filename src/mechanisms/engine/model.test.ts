import { describe, expect, it } from 'vitest'
import { bank, cylinderLayout, cylinderState, radius, rodLength, sliderCrank, throwOffset } from './model'

describe('V6 slider-crank geometry', () => {
  it('reaches both dead centres with a 2r stroke and a finite connecting rod', () => {
    const r = 43.35,
      l = 155
    const p = (deg: number) => sliderCrank((deg * Math.PI) / 180, r, l).position
    expect(p(0)).toBeCloseTo(l + r)
    expect(p(90)).toBeCloseTo(Math.sqrt(l * l - r * r))
    expect(p(180)).toBeCloseTo(l - r)
    expect(p(360)).toBeCloseTo(p(0))
    expect(p(0) - p(180)).toBeCloseTo(86.7)
    expect(throwOffset(0, 'technic')).toBe(throwOffset(2, 'technic'))
    expect(throwOffset(1, 'technic') - bank).toBeCloseTo(Math.PI)
  })
  it('rejects invalid dimensions and angles', () => {
    for (const [r, l] of [
      [1, 0],
      [0, 2],
      [2, 2],
      [NaN, 2],
      [1, Infinity],
      [-1, 4],
    ])
      expect(() => sliderCrank(0, r, l)).toThrow()
    expect(() => sliderCrank(NaN, 1, 2)).toThrow()
  })
  it('keeps all six pin-to-wrist lengths, continuity and bank phases through 360 degrees', () => {
    for (const mode of ['technic', 'real'] as const)
      for (let i = 0; i < 6; i++) {
        const { axis } = cylinderLayout(i, mode)
        let prior = cylinderState(0, i, mode).position
        for (let n = 0; n <= 360; n++) {
          const phase = (n * Math.PI) / 180
          const c = cylinderState(phase, i, mode)
          const pinAngle = phase + throwOffset(i % 3, mode)
          const dy = c.position * Math.cos(axis) - radius * Math.cos(pinAngle)
          const dz = c.position * Math.sin(axis) - radius * Math.sin(pinAngle)
          expect(Math.abs(Math.hypot(dy, dz) - rodLength)).toBeLessThan(1e-10)
          expect(Math.abs(c.position - prior)).toBeLessThan(0.014)
          expect(Math.abs(dz - rodLength * Math.sin(axis + c.tilt))).toBeLessThan(1e-10)
          prior = c.position
        }
      }
  })
})
