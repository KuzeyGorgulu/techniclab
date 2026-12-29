import { expect, it } from 'vitest'
import {
  steeringState,
  rackZ,
  king,
  toe,
  tieLength,
  fromRadius,
  idealAngle,
  atPhase,
  rackTravel,
} from './model'
it('uses the pinion pitch radius and radians with a centered, straight neutral', () => {
  expect(rackTravel(Math.PI / 2)).toBeCloseTo((0.44 * Math.PI) / 2)
  const state = steeringState(0)
  expect(state.left.angle).toBeCloseTo(0, 10)
  expect(state.right.angle).toBeCloseTo(0, 10)
  expect(state.radius).toBeNull()
})
it('preserves both links and mirror symmetry at every reachable input', () => {
  for (let i = -850; i <= 850; i++) {
    const { left, right, radius } = steeringState(i / 10)
    expect(left.angle).toBeCloseTo(-steeringState(-i / 10).right.angle, 10)
    for (const link of [left, right]) {
      expect(Math.hypot(link.jointX - link.rack, link.jointZ - rackZ)).toBeCloseTo(tieLength, 10)
      expect(Math.hypot(link.jointX - link.pivot, link.jointZ)).toBeCloseTo(Math.hypot(toe, rackZ), 10)
      expect(Math.abs(link.pivot)).toBe(king)
    }
    if (i > 0) {
      expect(left.angle).toBeGreaterThan(right.angle)
      expect(idealAngle(-1, radius, 1)).toBeGreaterThan(idealAngle(1, radius, 1))
    }
  }
})
it('solves the inverse radius and constrains extreme user input', () => {
  for (const r of [5, 8, 20, 60]) expect(steeringState(fromRadius(r)).radius).toBeCloseTo(r, 5)
  expect(atPhase({ input: 400 }, 0).slide).toBe(steeringState(85).slide)
  expect(atPhase({ input: -30 }, 2 * Math.PI).phi).toBeCloseTo(steeringState(-30).phi, 10)
})
