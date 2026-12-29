import { expect, it } from 'vitest'
import { differential, speeds, ratio } from './model'
it('takes half of the wheel speed difference on each side', () => {
  expect(differential(100, 20)).toMatchObject({ left: 80, right: 120, pinion: 140, difference: 40 })
  expect(differential(100, 100)).toMatchObject({ left: 0, right: 200 })
  expect(differential(0, 40)).toMatchObject({ left: -40, right: 40 })
  expect(differential(0, 0).pinion).toBe(0)
})
it('preserves the mean and ratio with either sign and different inputs', () => {
  for (let i = -200; i <= 200; i++)
    for (const mode of ['technic', 'real'] as const) {
      const a = speeds({ rpm: i, split: 86 }, mode)
      expect((a.left + a.right) / 2).toBeCloseTo(a.carrier, 10)
      expect(a.pinion / ratio(mode)).toBeCloseTo(a.carrier, 10)
      expect(mode === 'real' ? a.pinion : a.carrier).toBeCloseTo(i)
    }
})
