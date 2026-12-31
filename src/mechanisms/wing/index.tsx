import { wingCopy } from '../../i18n/wingCopy'
import { localize, type Language } from '../../i18n/messages'
import type { MechanismDefinition } from '../../core/types'
import { mechanism, realPose } from './model'
import { Scene } from './Scene'

export function wing(language: Language): MechanismDefinition {
  const c = localize(wingCopy, language)
  return {
    id: 'wing',
    name: c.rearWing,
    subtitle: c.subtitle,
    camera: [8.5, 4.1, 11.75],
    floor: -1.69,
    Scene,
    slowdown: 1,
    rpm: () => 10,
    phaseName: c.phaseName,
    defaults: { position: 50, angle: 30, speed: 200, flow: 1, cycle: 1 },
    controls: [
      {
        key: 'position',
        label: c.initialLeverPosition,
        min: 0,
        max: 100,
        unit: '%',
        manual: true,
        show: (_, m) => m === 'technic',
        hint: c.positionHint,
      },
      {
        key: 'angle',
        label: c.illustrativeWingAngle,
        min: 0,
        max: 60,
        unit: '°',
        manual: true,
        show: (_, m) => m === 'real',
        hint: c.angleHint,
      },
      {
        key: 'speed',
        label: c.illustrativeVehicleSpeed,
        min: 0,
        max: 340,
        step: 5,
        unit: c.kmH,
        show: (_, m) => m === 'real',
      },
      { key: 'flow', label: c.airflow, min: 0, max: 1, toggle: true, show: (_, m) => m === 'real' },
      {
        key: 'cycle',
        label: c.cycleTheWingAutomatically,
        min: 0,
        max: 1,
        toggle: true,
        manual: true,
        show: (_, m) => m === 'real',
        hint: c.cycleHint,
      },
    ],
    adjust: (v, key) => {
      if (key === 'angle') return { ...v, position: (v.angle / 60) * 100, cycle: 0 }
      if (key === 'position') return { ...v, angle: v.position * 0.6 }
      return v
    },
    presets: [
      { name: c.closed, values: { position: 0, angle: 0, cycle: 0 }, play: false },
      { name: c.open, values: { position: 100, angle: 60 }, play: false, mode: 'technic' },
      { name: c.open, values: { position: 35, angle: 21, cycle: 0 }, mode: 'real' },
      { name: c.leverCycle, values: { position: 0, angle: 0, cycle: 1 }, mode: 'technic' },
      { name: 'V-Max', values: { position: 0, angle: 0, speed: 200, cycle: 0, flow: 1 }, mode: 'real' },
      { name: c.airBrake, values: { position: 100, angle: 60, cycle: 0, flow: 1 }, mode: 'real' },
      { name: c.lowSpeed, values: { speed: 100, position: 35, angle: 21, cycle: 0, flow: 1 }, mode: 'real' },
      { name: c.highSpeed, values: { speed: 200, position: 35, angle: 21, cycle: 0, flow: 1 }, mode: 'real' },
    ],
    readings: (v, m, t) => {
      if (m === 'technic') {
        const p = mechanism(v.position, t.phase)
        return [
          [c.lever, String(Math.round(p.fraction * 100)), '%'],
          [
            c.liftTravel,
            String(
              Math.round(((p.dy - mechanism(0, 0).dy) / (mechanism(100, 0).dy - mechanism(0, 0).dy)) * 100),
            ),
            '%',
          ],
        ]
      }
      const p = realPose(v, t.phase)
      return [
        [c.speed, String(v.speed), c.kmH],
        [c.angle, p.angle.toFixed(1), '°'],
        p.dragN === null
          ? [c.dragIndex, p.dragIndex.toFixed(2)]
          : [c.drag2017, (p.dragN / 1000).toFixed(2), 'kN'],
        [c.downforceIndex, p.downIndex.toFixed(2)],
      ]
    },
    parts: {
      lever: {
        name: c.redLever,
        mode: 'technic',
        category: c.input,
        purpose: c.leverPurpose,
        links: c.leverLinks,
        movement: c.leverMovement,
      },
      rod: {
        name: c.connectingLink,
        mode: 'technic',
        category: c.transmission,
        purpose: c.rodPurpose,
        links: c.rodLinks,
        movement: c.rodMovement,
      },
      rocker: {
        name: c.liftArms,
        mode: 'technic',
        category: c.output,
        purpose: c.rockerPurpose,
        links: c.rockerLinks,
        movement: c.rockerMovement,
      },
      blade: {
        name: c.rearWing,
        category: c.movingSurface,
        purpose: c.bladePurpose,
        links: c.bladeLinks,
        movement: c.bladeMovement,
      },
      base: {
        name: c.rearFrame,
        category: c.support,
        purpose: c.basePurpose,
        links: c.baseLinks,
        movement: c.baseMovement,
      },
      actuator: {
        name: c.actuator,
        mode: 'real',
        category: c.teachingModel,
        purpose: c.actuatorPurpose,
        links: c.actuatorLinks,
        movement: c.actuatorMovement,
      },
      flow: {
        name: c.flowTraces,
        mode: 'real',
        category: c.teachingModel,
        purpose: c.flowPurpose,
        links: c.flowLinks,
        movement: c.flowMovement,
      },
      forces: {
        name: c.forceArrows,
        mode: 'real',
        category: c.teachingModel,
        purpose: c.forcesPurpose,
        links: c.forcesLinks,
        movement: c.forcesMovement,
      },
    },
    learn: {
      what: c.what,
      why: c.why,
      how: c.how,
      physics: c.physics,
      difference: c.difference,
      experiment: c.experiment,
    },
    build: {
      stage: c.stage,
      pages: c.pages,
      steps: [c.step1, c.step2, c.step3],
      caution: c.caution,
      check: c.check,
    },
  }
}
