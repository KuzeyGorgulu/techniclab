import { expect, it } from 'vitest'
import { assembly, partitions } from './model'
it('fully joins the subframes before seating the pins, with finite travel', () => {
  const v = { zone: 0, loads: 0, lift: 0, join: 0 }
  expect(assembly(v, 0).gap).toBe(1.55)
  expect(assembly(v, Math.PI)).toMatchObject({ gap: 0, pinOut: 0 })
  for (let k = 0; k <= 360; k++) {
    const a = assembly(v, (k * Math.PI) / 180)
    expect(a.gap).toBeGreaterThanOrEqual(0)
    expect(a.gap).toBeLessThanOrEqual(1.55)
    if (a.gap > 0.2) expect(a.pinOut).toBe(1)
  }
  expect(assembly({ ...v, loads: 1 }, 0).gap).toBe(0)
  expect(assembly({ ...v, lift: 130 }, 0).engineLift).toBeCloseTo(1.7)
})
it('isolates a single region and restores all three', () => {
  for (const i of [1, 2, 3]) expect(Object.values(partitions(i)).filter(Boolean)).toHaveLength(1)
  expect(Object.values(partitions(0)).every(Boolean)).toBe(true)
})
