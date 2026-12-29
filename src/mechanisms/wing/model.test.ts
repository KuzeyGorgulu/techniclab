import { expect, it } from 'vitest'
import { aero, arm, crank, mechanism, pivot, span } from './model'

it('retains the coupler and lift links throughout the complete cycle', () => {
  for (let i = 0; i <= 360; i++) {
    const m = mechanism(0, (i * Math.PI) / 180)
    expect(pivot.rear + m.pinX - (pivot.front + m.pinX)).toBeCloseTo(span, 10)
    expect(Math.hypot(m.pinX, m.pinY)).toBeCloseTo(crank, 10)
    expect(Math.hypot(m.dx, m.dy)).toBeCloseTo(arm, 10)
  }
  expect(mechanism(100, 0).dy).toBeGreaterThan(mechanism(0, 0).dy)
})
it('returns zero forces at rest, positive drag along +X and negative vertical force', () => {
  expect(aero(0, 0)).toMatchObject({ dragN: 0, dragX: 0, downY: 0 })
  expect(aero(0, 45)).toMatchObject({ dragX: 0, downY: 0 })
  expect(aero(180, 35).dragX).toBeGreaterThan(0)
  expect(aero(180, 35).downY).toBeLessThan(0)
})
it('scales with speed squared and only uses Ford data at the V-Max position', () => {
  expect(aero(200, 0).dragN).toBeCloseTo(1305, -1)
  expect(aero(200, 0).dragN!).toBeCloseTo(4 * aero(100, 0).dragN!)
  expect(aero(200, 20).downIndex).toBeCloseTo(4 * aero(100, 20).downIndex)
  expect(aero(200, 60).dragN).toBeNull()
  expect(aero(-1, 0).q).toBe(0)
  expect(aero(350, 85)).toEqual(aero(340, 60))
})
