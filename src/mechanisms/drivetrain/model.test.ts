import { it, expect } from 'vitest'
import { drive, externalGear, finalDrive, thirdGear, cvSpeed, inclination, axlePose, length } from './model'
it('propagates signed wheel input through the bevel and external meshes', () => {
  const a = drive({ rpm: 120, direction: 0 }, 'technic')
  expect(a.intermediate).toBe(168)
  expect(a.crank).toBe(-280)
  expect(drive({ rpm: 120, direction: 1 }, 'technic').crank).toBe(280)
  expect(externalGear(-60, 12, 20)).toEqual(36)
  expect(() => externalGear(100, 12, 0)).toThrow()
})
it('takes the crank input in the representative fixed third gear', () => {
  for (const rpm of [0, 50, 180]) {
    const a = drive({ rpm, direction: 1 }, 'real')
    expect(a.crank).toBeCloseTo(-rpm)
    expect(a.wheel).toBeCloseTo(-rpm / (thirdGear * finalDrive))
    if (!rpm)
      for (const m of ['technic', 'real'] as const)
        expect(Math.abs(drive({ rpm, direction: 0 }, m).crank)).toBe(0)
  }
})
it('fixes the separation of suspension pivots and matches CV speed at every joint angle', () => {
  for (let angle = -28; angle <= 28; angle += 0.25) {
    const p = axlePose(angle)
    expect(Math.hypot(p.horizontal, p.lift)).toBeCloseTo(length, 10)
    expect(cvSpeed(-150, angle)).toBe(-150)
    expect(cvSpeed(0, angle)).toBe(0)
  }
  for (const a of [-13, 13])
    for (const h of [-13, 13])
      for (let i = 0; i < 360; i++) {
        const angle = inclination({ angle: a, height: h, bump: 1 }, i / 60, 1)
        expect(Math.abs(angle)).toBeLessThan(28)
      }
  expect(() => cvSpeed(150, 45)).toThrow()
})
