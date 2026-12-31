import { steeringCopy } from '../../i18n/steeringCopy'
import { localize, type Language } from '../../i18n/messages'
import type { MechanismDefinition } from '../../core/types'
import { radians } from '../../core/motion'
import { atPhase, steeringState, sync } from './model'
import { Scene } from './Scene'

export function steering(language: Language): MechanismDefinition {
  const c = localize(steeringCopy, language)
  return {
    id: 'steering',
    name: c.steering,
    subtitle: c.subtitle,
    camera: [3.2, 9.25, 12.8],
    floor: -1.55,
    Scene,
    defaults: { input: 42, radius: steeringState(42).radius!, guides: 1, ack: 1 },
    controls: [
      {
        key: 'input',
        min: -85,
        max: 85,
        step: 0.1,
        label: c.initialPinionAngle,
        unit: '°',
        manual: true,
        hint: c.inputHint,
      },
      {
        key: 'radius',
        min: 5,
        max: 60,
        step: 0.1,
        label: c.setByRadius,
        unit: 'm',
        manual: true,
        hint: c.radiusHint,
      },
      { key: 'guides', min: 0, max: 1, label: c.wheelHeadings, toggle: true },
      {
        key: 'ack',
        min: 0,
        max: 1,
        label: c.idealAckermann,
        toggle: true,
        show: (_, m) => m === 'real',
        hint: c.ackHint,
      },
    ],
    presets: [
      { name: c.straight, values: { input: 0, radius: 60 }, play: false },
      { name: c.left, values: { input: 65, radius: steeringState(65).radius! }, play: false },
      { name: c.right, values: { input: -65, radius: steeringState(-65).radius! }, play: false },
      { name: c.smallAngle, values: { input: 18, radius: steeringState(18).radius! }, play: false },
      { name: c.largeAngle, values: { input: 85, radius: 5 }, play: false },
      { name: c.compareAngles, values: { input: 0, radius: 60, guides: 1, ack: 1 }, phase: 45 },
    ],
    phaseName: c.phaseName,
    adjust: sync,
    slowdown: 1,
    rpm: () => 10,
    readings: (v, _, t) => {
      const { left, right, radius, slide } = atPhase(v, t.phase)
      const deg = (a: number) => (Math.abs(a) < 1e-8 ? '0' : (a / radians).toFixed(1))
      return [
        [c.leftAngle, deg(left.angle), '°'],
        [c.rack, Math.abs(slide) < 1e-8 ? '0' : slide.toFixed(2), c.units],
        [c.rightAngle, deg(right.angle), '°'],
        [c.radius, radius === null ? '∞' : radius.toFixed(1), 'm'],
      ]
    },
    parts: {
      input: {
        name: c.steeringInputAndShaft,
        category: c.input,
        purpose: c.inputPurpose,
        links: c.inputLinks,
        movement: c.inputMovement,
      },
      pinion: {
        name: c.inputLinks,
        category: c.gear,
        purpose: c.pinionPurpose,
        links: c.pinionLinks,
        movement: c.pinionMovement,
      },
      rack: {
        name: c.rack,
        category: c.linearGear,
        purpose: c.rackPurpose,
        links: c.rackLinks,
        movement: c.rackMovement,
      },
      tie: {
        name: c.tieRods,
        category: c.linkage,
        purpose: c.tiePurpose,
        links: c.tieLinks,
        movement: c.tieMovement,
      },
      hub: {
        name: c.hubAndSteeringArm,
        category: c.joint,
        purpose: c.hubPurpose,
        links: c.hubLinks,
        movement: c.hubMovement,
      },
      wheel: {
        name: c.frontWheels,
        category: c.output,
        purpose: c.wheelPurpose,
        links: c.wheelLinks,
        movement: c.wheelMovement,
      },
      base: {
        name: c.chassisMount,
        category: c.support,
        purpose: c.basePurpose,
        links: c.baseLinks,
        movement: c.baseMovement,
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
