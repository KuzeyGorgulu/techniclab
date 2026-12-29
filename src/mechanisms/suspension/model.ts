import { clamp } from '../../core/motion'
import type { Values, Mode } from '../../core/types'

const tau = Math.PI * 2,
  m = 250,
  sampleCount = 240
export const corners = ['fl', 'fr', 'rl', 'rr']
export const wheelNames = ['Sol ön', 'Sağ ön', 'Sol arka', 'Sağ arka']
export const stiffness = (v: Values, i: number) => (v.compare && i === 1 ? v.second : v.k)
export function hooke(k: number, mm: number) {
  return { force: k * mm, energy: 0.0005 * k * mm * mm }
}
export const sag = (load: number, k: number) => clamp(load, 0, 1000) / clamp(k, 20, 48)

// Sinusoidal road, one 1 s bump per cycle. Start at the periodic solution to avoid
// introducing arbitrary free oscillation in the undamped Technic model.
export function response(k: number, c: number) {
  const spring = clamp(k, 20, 48) * 1000,
    dashpot = clamp(c, 0, 3000)
  const A = spring - m * tau * tau,
    B = dashpot * tau
  const re = (spring * A + B * B) / (A * A + B * B),
    im = (B * (A - spring)) / (A * A + B * B)
  let x = 0.5 * (1 - re),
    v = 0.5 * tau * im
  const output = new Float64Array(sampleCount + 1)
  const road = (t: number) => 0.5 * (1 - Math.cos(tau * t))
  const accel = (t: number, x: number, v: number) =>
    (spring * (road(t) - x) + dashpot * (0.5 * tau * Math.sin(tau * t) - v)) / m
  const dt = 1 / sampleCount
  for (let i = 0; i <= sampleCount; i++) {
    const t = i * dt
    output[i] = road(t) - x
    const a = accel(t, x, v)
    const v2 = v + (dt * a) / 2,
      a2 = accel(t + dt / 2, x + (dt * v) / 2, v2)
    const v3 = v + (dt * a2) / 2,
      a3 = accel(t + dt / 2, x + (dt * v2) / 2, v3)
    const v4 = v + dt * a3,
      a4 = accel(t + dt, x + dt * v3, v4)
    x += (dt * (v + 2 * v2 + 2 * v3 + v4)) / 6
    v += (dt * (a + 2 * a2 + 2 * a3 + a4)) / 6
  }
  return output
}
const cache = new Map<string, Float64Array>()
function sample(k: number, c: number, phase: number) {
  const key = k + '-' + c
  if (!cache.has(key)) {
    if (cache.size > 16) cache.clear()
    cache.set(key, response(k, c))
  }
  const data = cache.get(key)!
  const i = ((((phase % tau) + tau) % tau) / tau) * sampleCount
  const low = Math.floor(i)
  return data[low] + (data[low + 1] - data[low]) * (i - low)
}
export function compression(v: Values, mode: Mode, phase: number, i: number) {
  const envelope = 0.5 * (1 + Math.cos(phase))
  if (!v.source) return clamp(v[corners[i]], 0, 50) * envelope
  if (i !== v.wheel && !(v.wheel === 4 && i < 2)) return 0
  const k = stiffness(v, i)
  if (v.loadMode) return sag(v.load, k) * envelope
  return clamp(v.height, 0, 80) * sample(k, mode === 'real' ? v.damping : 0, phase)
}

export const lower = 1.8,
  upright = 0.85,
  mount = 1.2,
  lever = 0.69,
  pivot = 0.79
export const pushLength = Math.hypot(mount - lever, pivot + 0.425)
// Uniform bar under a constant torque, measured from the rocker to the fixed mount.
export function twistAngle(rockerAngle: number, fraction: number) {
  return rockerAngle * (1 - clamp(fraction, 0, 1))
}
export function linkage(mm: number, real: boolean) {
  const upper = real ? 1.5 : lower
  const lift = clamp(mm, -50, 50) * 0.011
  const alpha = Math.asin(lift / lower)
  const x = lower * Math.cos(alpha),
    y = -0.425 + lift
  // The upper ball joint is the outward intersection of two circles.
  const dx = x - (lower - upper),
    dy = y - 0.425,
    d = Math.hypot(dx, dy)
  const beta =
    Math.atan2(dy, dx) +
    Math.acos(clamp((d * d + upper * upper - upright * upright) / (2 * d * upper), -1, 1))
  const topX = lower - upper + upper * Math.cos(beta),
    topY = 0.425 + upper * Math.sin(beta)
  const camber = Math.atan2(x - topX, topY - y)
  const footX = mount * Math.cos(alpha),
    footY = -0.425 + mount * Math.sin(alpha)
  const span = Math.hypot(footX, footY - pivot)
  const theta =
    Math.atan2(footY - pivot, footX) +
    Math.acos(clamp((span * span + lever * lever - pushLength * pushLength) / (2 * span * lever), -1, 1))
  const tipX = lever * Math.cos(theta),
    tipY = pivot + lever * Math.sin(theta)
  return { alpha, beta, x, y, topX, topY, camber, footX, footY, theta, tipX, tipY }
}
