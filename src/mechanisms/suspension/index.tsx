import { suspensionCopy } from '../../i18n/suspensionCopy'
import { localize, type Language } from '../../i18n/messages'
import type { MechanismDefinition, Values } from '../../core/types'
import { compression, corners, hooke, stiffness } from './model'
import { Scene } from './Scene'

const bump = { source: 1, loadMode: 0, wheel: 0, height: 72, compare: 0, k: 22 }
export function suspension(language: Language): MechanismDefinition {
  const c = localize(suspensionCopy, language)
  const wheelNames = [c.frontLeft, c.frontRight, c.rearLeft, c.rearRight]
  return {
    id: 'suspension',
    name: c.suspension,
    subtitle: c.subtitle,
    camera: [7.1, 10.8, 14.1],
    floor: -1.94,
    Scene,
    defaults: { ...bump, fl: 32, fr: 0, rl: 22, rr: 0, load: 750, damping: 1650, second: 44 },
    caption: (v, m) =>
      v.source && !v.loadMode ? c.dynamicCaption + (m === 'real' ? c.damped : c.undamped) : c.springCaption,
    initialPreset: c.singleWheel,
    controls: [
      { key: 'source', min: 0, max: 1, options: [c.position, c.bumpLoad], label: c.input, manual: true },
      ...corners.map((key, i) => ({
        key,
        label: wheelNames[i] + c.height,
        min: 0,
        max: 50,
        unit: 'mm',
        manual: true,
        show: (v: Values) => !v.source,
      })),
      {
        key: 'loadMode',
        min: 0,
        max: 1,
        label: c.excitation,
        options: [c.bump, c.staticLoad],
        manual: true,
        show: (v) => !!v.source,
      },
      {
        key: 'wheel',
        min: 0,
        max: 4,
        label: c.activeWheel,
        options: [...wheelNames, c.bothFronts],
        show: (v) => !!v.source,
      },
      {
        key: 'height',
        min: 0,
        max: 80,
        label: c.roadHeight,
        unit: 'mm',
        show: (v) => !!v.source && !v.loadMode,
        hint: c.heightHint,
      },
      {
        key: 'load',
        min: 0,
        max: 1000,
        label: c.loadPerWheel,
        unit: 'N',
        step: 10,
        manual: true,
        show: (v) => !!v.source && !!v.loadMode,
      },
      { key: 'k', label: c.equivalentSpringRate, min: 20, max: 48, unit: 'N/mm' },
      {
        key: 'damping',
        min: 0,
        max: 3000,
        step: 50,
        label: c.dampingCoefficient,
        unit: 'N·s/m',
        show: (v, m) => m === 'real' && !!v.source && !v.loadMode,
      },
      {
        key: 'compare',
        min: 0,
        max: 1,
        toggle: true,
        label: c.compareFrontSprings,
        show: (v) => !!v.source && v.wheel === 4,
      },
      {
        key: 'second',
        min: 20,
        max: 48,
        label: c.frontRightSpringRate,
        unit: 'N/mm',
        show: (v) => !!v.source && v.wheel === 4 && !!v.compare,
      },
    ],
    adjust: (v, key) => {
      const index = corners.indexOf(key)
      if (index >= 0) v.wheel = index
      if (!v.source || v.wheel !== 4) v.compare = 0
      return v
    },
    presets: [
      { name: c.singleWheel, values: bump },
      { name: c.bothFrontWheels, values: { ...bump, wheel: 4 } },
      {
        name: c.unequalHeights,
        values: { source: 0, fl: 48, fr: 5, rl: 32, rr: 12, wheel: 0, compare: 0 },
        play: false,
      },
      { name: c.compareSprings, values: { ...bump, wheel: 4, compare: 1, k: 20, second: 48 } },
      { name: c.staticLoad, values: { ...bump, wheel: 4, loadMode: 1, load: 800, k: 20 }, play: false },
    ],
    phaseName: c.phaseName,
    slowdown: 3,
    rpm: () => 60,
    readings: (v, m, t) => {
      const i = v.wheel === 4 ? 0 : v.wheel
      const mm = compression(v, m, t.phase, i),
        k = stiffness(v, i),
        { force, energy } = hooke(k, mm)
      if (v.compare && v.wheel === 4) {
        const right = compression(v, m, t.phase, 1)
        return [
          [c.frontLeft, mm.toFixed(1), 'mm'],
          [c.leftSpring, k.toString(), 'N/mm'],
          [c.frontRight, right.toFixed(1), 'mm'],
          [c.rightSpring, v.second.toString(), 'N/mm'],
        ]
      }
      return [
        [wheelNames[i], mm.toFixed(1), 'mm'],
        [c.springForce, force.toFixed(0), 'N'],
        [c.energy, energy.toFixed(2), 'J'],
      ]
    },
    parts: {
      arms: {
        name: c.upperAndLowerControlArms,
        category: c.guide,
        purpose: c.armsPurpose,
        links: c.armsLinks,
        movement: c.armsMovement,
      },
      spring: {
        name: c.coilSpring,
        category: c.energyStorage,
        purpose: c.springPurpose,
        links: c.springLinks,
        movement: c.springMovement,
      },
      mount: {
        name: c.chassisMount,
        category: c.fixedReference,
        purpose: c.mountPurpose,
        links: c.mountLinks,
        movement: c.mountMovement,
      },
      hub: {
        name: c.hubAndUpright,
        category: c.support,
        purpose: c.hubPurpose,
        links: c.hubLinks,
        movement: c.hubMovement,
      },
      wheel: {
        name: c.wheels,
        category: c.roadContact,
        purpose: c.wheelPurpose,
        links: c.wheelLinks,
        movement: c.wheelMovement,
      },
      road: {
        name: c.testPlatform,
        category: c.teachingModel,
        purpose: c.roadPurpose,
        links: c.roadLinks,
        movement: c.roadMovement,
      },
      pushrod: {
        name: c.pushrod,
        mode: 'real',
        category: c.linkage,
        purpose: c.pushrodPurpose,
        links: c.pushrodLinks,
        movement: c.pushrodMovement,
      },
      rocker: {
        name: c.rocker,
        mode: 'real',
        category: c.lever,
        purpose: c.rockerPurpose,
        links: c.rockerLinks,
        movement: c.rockerMovement,
      },
      torsion: {
        name: c.torsionBar,
        mode: 'real',
        category: c.springElement,
        purpose: c.torsionPurpose,
        links: c.torsionLinks,
        movement: c.torsionMovement,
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
