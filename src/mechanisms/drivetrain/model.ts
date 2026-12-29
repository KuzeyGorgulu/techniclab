import type { Mode, Values } from '../../core/types'
import { clamp, radians } from '../../core/motion'

export const finalDrive = 3.667
export const thirdGear = 1.626
export const length = 2.32
export const support = 1.32

export function axlePose(angle: number) {
  const beta = clamp(angle, -28, 28) * radians
  return { beta, horizontal: length * Math.cos(beta), lift: length * Math.sin(beta) }
}
export function inclination(v: Values, time: number, side: number) {
  const angle = v.angle * radians
  const bump = side > 0 && v.bump ? 0.105 * Math.sin(time * 2.8) : 0
  const height = Math.sin(angle) + (side > 0 ? v.height / 100 : 0) + bump
  return Math.asin(clamp(height, -0.46, 0.46)) / radians
}

// Positive joint speed is measured in one common axle direction, not from each wheel's outside.
export function cvSpeed(input: number, angle: number) {
  if (!Number.isFinite(angle) || Math.abs(angle) > 28) throw new RangeError('Outside joint travel')
  return input
}
export function externalGear(input: number, driverTeeth: number, drivenTeeth: number) {
  if (!(driverTeeth > 0 && drivenTeeth > 0)) throw new RangeError('Positive gear teeth required')
  return (-input * driverTeeth) / drivenTeeth
}
export function fromWheels(wheel: number, mode: Mode) {
  const intermediate = wheel * (mode === 'technic' ? 28 / 20 : finalDrive)
  const crank = mode === 'technic' ? externalGear(intermediate, 20, 12) : intermediate * thirdGear
  return { wheel, intermediate, crank }
}
export function drive(v: Values, mode: Mode) {
  const input = v.rpm * (v.direction === 0 ? 1 : -1)
  return fromWheels(mode === 'technic' ? input : input / (thirdGear * finalDrive), mode)
}
