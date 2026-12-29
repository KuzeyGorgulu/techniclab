import type { ComponentType, MutableRefObject } from 'react'

export type Mode = 'technic' | 'real'
export type Vec = [number, number, number]
export type Values = Record<string, number>
export type Motion = { phase: number; time: number; aux: number }
export type MotionRef = MutableRefObject<Motion>
export type SceneProps = {
  mode: Mode
  values: Values
  motion: MotionRef
  explode: number
  selected: string
}
export type Control = {
  key: string
  label: string
  min: number
  max: number
  step?: number
  unit?: string
  options?: string[]
  toggle?: boolean
  manual?: boolean
  hint?: string
  show?: (v: Values, m: Mode) => boolean
}
export type Preset = { name: string; values: Values; phase?: number; play?: boolean; mode?: Mode }
export type PartInfo = {
  name: string
  category: string
  purpose: string
  links: string
  movement: string
  mode?: Mode
}
export type Reading = [label: string, value: string, unit?: string]
export interface MechanismDefinition {
  id: string
  name: string
  subtitle: string
  camera: Vec
  floor: number
  Scene: ComponentType<SceneProps>
  defaults: Values
  controls: Control[]
  presets: Preset[]
  parts: Record<string, PartInfo>
  learn: { what: string; why: string; how: string; physics: string; difference: string; experiment: string }
  build: { stage: string; pages: string; steps: string[]; caution: string; check: string }
  slowdown: number
  rpm: (v: Values, m: Mode) => number
  auxRpm?: (v: Values, m: Mode) => number
  readings: (v: Values, m: Mode, t: Motion, selected: string) => Reading[]
  Diagram?: ComponentType<{ values: Values; mode: Mode }>
  phaseName?: string
  initialPreset?: string
  caption?: (v: Values, m: Mode) => string
  modeChange?: (v: Values, m: Mode) => Values
  adjust?: (next: Values, key: string, mode: Mode) => Values
}
export interface VehicleProfile {
  name: string
  mechanisms: MechanismDefinition[]
  sources: [string, string][]
}
