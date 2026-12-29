import type { MechanismDefinition, Mode, Motion, Values } from './types'
export const radians = Math.PI / 180
export const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, Number.isFinite(n) ? n : min))
export function limit(d: Pick<MechanismDefinition, 'defaults' | 'controls'>, input: Values): Values {
  const out = { ...d.defaults }
  for (const c of d.controls) {
    const n = input[c.key]
    if (!Number.isFinite(n)) continue
    const snapped = c.min + Math.round((n - c.min) / (c.step ?? 1)) * (c.step ?? 1)
    out[c.key] = clamp(+snapped.toFixed(6), c.min, c.max)
  }
  return out
}
export function seek(
  d: Pick<MechanismDefinition, 'rpm' | 'auxRpm'>,
  v: Values,
  m: Mode,
  phase: number,
): Motion {
  const rpm = d.rpm(v, m)
  const aux = d.auxRpm?.(v, m) ?? 0
  const ratio = rpm === 0 ? (aux === 0 ? 0 : 1) : aux / rpm
  return { phase: !rpm && aux ? 0 : phase, aux: phase * ratio, time: phase / (2 * Math.PI) }
}
export function advance(
  t: Motion,
  dt: number,
  speed: number,
  rpm: number,
  aux: number,
  slowdown: number,
): Motion {
  const seconds = clamp(dt, 0, 0.05) * speed
  const delta = (seconds * Math.PI) / (30 * slowdown)
  return { phase: t.phase + rpm * delta, aux: t.aux + aux * delta, time: t.time + seconds }
}
