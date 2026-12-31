import { chassisCopy } from '../../i18n/chassisCopy'
import { localize, type Language } from '../../i18n/messages'
import type { MechanismDefinition } from '../../core/types'
import { Scene } from './Scene'
import { assembly } from './model'

export function chassis(language: Language): MechanismDefinition {
  const c = localize(chassisCopy, language)
  return {
    id: 'chassis',
    name: c.chassis,
    subtitle: c.subtitle,
    camera: [8.4, 9.6, 14.4],
    floor: -1.04,
    Scene,
    slowdown: 1,
    rpm: () => 10,
    phaseName: c.phaseName,
    defaults: { zone: 0, join: 100, lift: 0, opacity: 11, structure: 0, loads: 0 },
    controls: [
      {
        key: 'zone',
        label: c.isolateSection,
        min: 0,
        max: 3,
        options: [c.all, c.front, c.centre, c.rear],
        manual: true,
      },
      {
        key: 'join',
        label: c.initialAssemblyPosition,
        min: 0,
        max: 100,
        unit: '%',
        manual: true,
        show: (v) => !v.zone,
        hint: c.joinHint,
      },
      {
        key: 'lift',
        label: c.liftTheV6FromItsMounts,
        min: 0,
        max: 100,
        unit: '%',
        manual: true,
        show: (v) => v.zone === 0 || v.zone === 3,
        hint: c.liftHint,
      },
      { key: 'opacity', label: c.bodyOpacity, min: 0, max: 100, unit: '%' },
      { key: 'structure', label: c.highlightTheFrame, min: 0, max: 1, toggle: true },
      {
        key: 'loads',
        label: c.traceLoadPaths,
        min: 0,
        max: 1,
        toggle: true,
        manual: true,
        show: (v) => !v.zone,
        hint: c.loadsHint,
      },
    ],
    adjust: (v, key) => {
      if (key === 'join' || key === 'zone') return { ...v, loads: 0 }
      if (key === 'loads' && v.loads) return { ...v, join: 100 }
      return v
    },
    presets: [
      { name: c.assemble, values: { zone: 0, join: 0, loads: 0, structure: 0, lift: 0, opacity: 0 } },
      {
        name: c.enginePlacement,
        values: { zone: 3, join: 100, lift: 67, loads: 0, opacity: 0, structure: 0 },
        play: false,
      },
      { name: c.loadPath, values: { zone: 0, join: 100, lift: 0, loads: 1, opacity: 0, structure: 0 } },
      {
        name: c.structuralFrame,
        values: { zone: 0, join: 100, lift: 0, structure: 1, opacity: 0, loads: 0 },
        play: false,
      },
    ],
    readings: (v, m, t) => {
      const state = assembly(v, t.phase)
      return [
        [c.section, [c.all, c.front, c.centre, c.rear][v.zone]],
        [c.engagement, v.zone ? '—' : String(Math.round(100 * state.joined)), v.zone ? '' : '%'],
        ['V6', v.zone === 1 || v.zone === 2 ? '—' : v.lift ? c.detached : c.seated],
      ]
    },
    parts: {
      front: {
        name: c.frontModule,
        category: c.supportStructure,
        purpose: c.frontPurpose,
        links: c.frontLinks,
        movement: c.frontMovement,
      },
      rear: {
        name: c.rearModule,
        category: c.supportStructure,
        purpose: c.rearPurpose,
        links: c.rearLinks,
        movement: c.frontMovement,
      },
      center: {
        name: c.centreStructure,
        category: c.loadBearing,
        purpose: c.centerPurpose,
        links: c.centerLinks,
        movement: c.centerMovement,
      },
      seats: {
        name: c.cockpit,
        category: c.packaging,
        purpose: c.seatsPurpose,
        links: c.seatsLinks,
        movement: c.seatsMovement,
      },
      pins: {
        name: c.moduleConnectors,
        category: c.teachingModel,
        purpose: c.pinsPurpose,
        links: c.pinsLinks,
        movement: c.pinsMovement,
      },
      engine: {
        name: c.midMountedV6,
        category: c.packaging,
        purpose: c.enginePurpose,
        links: c.engineLinks,
        movement: c.engineMovement,
      },
      drive: {
        name: c.rearDrivetrain,
        category: c.transmission,
        purpose: c.drivePurpose,
        links: c.driveLinks,
        movement: c.driveMovement,
      },
      steer: {
        name: c.frontSteering,
        category: c.packaging,
        purpose: c.steerPurpose,
        links: c.steerLinks,
        movement: c.driveMovement,
      },
      wheels: {
        name: c.wheels,
        category: c.groundContact,
        purpose: c.wheelsPurpose,
        links: c.wheelsLinks,
        movement: c.wheelsMovement,
      },
      suspension: {
        name: c.suspensionMounts,
        category: c.loadTransfer,
        purpose: c.suspensionPurpose,
        links: c.suspensionLinks,
        movement: c.driveMovement,
      },
      body: {
        name: c.bodyCutaway,
        category: c.teachingModel,
        purpose: c.bodyPurpose,
        links: c.bodyLinks,
        movement: c.bodyMovement,
      },
      load: {
        name: c.loadPaths,
        category: c.teachingModel,
        purpose: c.loadPurpose,
        links: c.loadLinks,
        movement: c.loadMovement,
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
