import { it, expect } from 'vitest'
import {
  hooke,
  sag,
  response,
  compression,
  linkage,
  pushLength,
  lower,
  upright,
  mount,
  lever,
  pivot,
  twistAngle,
} from './model'

it('twists the rocker end of the torsion bar while keeping its chassis end fixed', () => {
  for (const mm of [-50, -25, 0, 25, 50]) {
    const { theta } = linkage(mm, true)
    expect(twistAngle(theta, 0)).toBeCloseTo(theta, 12)
    expect(twistAngle(theta, 0.5)).toBeCloseTo(theta / 2, 12)
    expect(twistAngle(theta, 1)).toBeCloseTo(0, 12)
  }
})

it('computes equivalent spring load and energy in SI units and limits inputs', () => {
  expect(hooke(25, 40)).toEqual({ force: 1000, energy: 20 })
  expect(sag(750, 25)).toBe(30)
  expect(sag(10000, 0)).toBe(50)
  expect(sag(-10, 25)).toBe(0)
  expect(compression({ source: 0, fl: 75 }, 'technic', 0, 0)).toBe(50)
})
it('matches the steady harmonic solution, including damping and independent corners', () => {
  for (const k of [20, 28, 48])
    for (const c of [0, 1800, 3000]) {
      const data = response(k, c),
        omega = 2 * Math.PI
      const amplitude = (250 * omega ** 2) / (2 * Math.hypot(k * 1000 - 250 * omega ** 2, c * omega))
      expect(Math.max(...data)).toBeCloseTo(amplitude, 4)
      expect(data[240]).toBeCloseTo(data[0], 6)
    }
  const v = { source: 1, k: 20, damping: 1800, height: 75, wheel: 0 }
  expect(compression(v, 'technic', 0, 1)).toBe(0)
  const initial = compression(v, 'technic', 0, 0)
  expect(initial).toBeGreaterThan(compression({ ...v, k: 48 }, 'technic', 0, 0))
  expect(initial).toBeGreaterThan(compression(v, 'real', 0, 0))
})
it('holds arm, upright, pushrod and rocker lengths throughout the full stroke', () => {
  for (const real of [true, false])
    for (let i = -500; i <= 500; i++) {
      const a = linkage(i / 10, real)
      expect(Math.hypot(a.x, a.y + 0.425)).toBeCloseTo(lower, 10)
      expect(Math.hypot(a.topX - (real ? 0.3 : 0), a.topY - 0.425)).toBeCloseTo(real ? 1.5 : lower, 10)
      expect(Math.hypot(a.topX - a.x, a.topY - a.y)).toBeCloseTo(upright, 10)
      expect(Math.hypot(a.tipX - a.footX, a.tipY - a.footY)).toBeCloseTo(pushLength, 10)
      expect(Math.hypot(a.footX, a.footY + 0.425)).toBeCloseTo(mount, 10)
      expect(Math.hypot(a.tipX, a.tipY - pivot)).toBeCloseTo(lever, 10)
    }
})
