import { describe, expect, it } from 'vitest'
import { advance, clamp, limit, radians, seek } from './motion'
import type { MechanismDefinition } from './types'
const fixture = {
  controls: [
    { key: 'rpm', label: 'Giriş', min: -200, max: 200 },
    { key: 'step', label: 'Adım', min: 0.1, max: 0.9, step: 0.1 },
  ],
  defaults: { rpm: 100, step: 0.3 },
  rpm: (v) => v.rpm,
  auxRpm: () => 20,
} satisfies Pick<MechanismDefinition, 'defaults' | 'controls' | 'rpm' | 'auxRpm'>

describe('motion and controls', () => {
  it('preserves finite defaults, clamps and snaps input', () => {
    expect(limit(fixture, { rpm: NaN, step: Infinity })).toEqual(fixture.defaults)
    expect(limit(fixture, { rpm: -1200, step: 0.85 })).toEqual({ rpm: -200, step: 0.9 })
    expect(clamp(NaN, 0, 1)).toBe(0)
  })
  it('uses physical RPM, visual slowdown and playback speed independently', () => {
    for (const rpm of [-1200, 0, 1200]) {
      let t = { phase: 0, time: 0, aux: 0 }
      for (let i = 0; i < 120; i++) t = advance(t, 1 / 120, 0.5, rpm, -100, 100)
      expect(t.phase).toBeCloseTo((((rpm / 100) * 0.5) / 60) * 2 * Math.PI, 11)
      expect(t.time).toBeCloseTo(0.5)
      expect(t.aux).toBeCloseTo(-Math.PI / 60)
    }
  })
  it('seeks the free wheels when the carrier is fixed', () => {
    expect(seek(fixture, { rpm: 0 }, 'technic', 90 * radians)).toMatchObject({ phase: 0, aux: Math.PI / 2 })
    expect(seek(fixture, { rpm: 100 }, 'technic', 90 * radians)).toMatchObject({
      phase: Math.PI / 2,
      aux: Math.PI / 10,
    })
  })
})
