import { drivetrainCopy } from '../../i18n/drivetrainCopy'
import { localize, type Language } from '../../i18n/messages'
import type { MechanismDefinition } from '../../core/types'
import { drive, inclination, cvSpeed } from './model'
import { Scene } from './Scene'

export function drivetrain(language: Language): MechanismDefinition {
  const c = localize(drivetrainCopy, language)
  return {
    id: 'drivetrain',
    name: c.drivetrainCv,
    subtitle: c.subtitle,
    camera: [6.3, 8, 13.75],
    floor: -2.376,
    Scene,
    caption: (_, m) => (m === 'technic' ? c.technicCaption : c.engineeringCaption),
    defaults: { rpm: 120, direction: 0, angle: 6, height: 5, bump: 1, flow: 1, isolate: 0 },
    controls: [
      {
        key: 'rpm',
        label: c.inputSpeed,
        min: 0,
        max: 300,
        step: 5,
        unit: 'RPM',
        hint: c.rpmHint,
      },
      { key: 'direction', label: c.rotationDirection, min: 0, max: 1, options: [c.forward, c.reverse] },
      { key: 'angle', label: c.baseAxleAngle, min: -13, max: 13, unit: '°', manual: true },
      {
        key: 'height',
        label: c.rightWheelExtraHeight,
        min: -13,
        max: 13,
        unit: '%',
        manual: true,
        hint: c.heightHint,
      },
      { key: 'bump', label: c.bumpUnderRightWheel, min: 0, max: 1, toggle: true },
      {
        key: 'flow',
        label: c.powerFlow,
        min: 0,
        max: 1,
        toggle: true,
        hint: c.flowHint,
      },
      {
        key: 'isolate',
        label: c.isolateComponents,
        min: 0,
        max: 2,
        options: [c.all, c.cvShafts, c.transmission],
      },
    ],
    presets: [
      { name: c.levelAxle, values: { angle: 0, height: 0, bump: 0, direction: 0, isolate: 0, rpm: 120 } },
      {
        name: c.oneWheelOnABump,
        values: { angle: 6, height: 5, bump: 1, direction: 0, isolate: 0, rpm: 120 },
      },
      { name: c.reverseRotation, values: { direction: 1, rpm: 135, isolate: 0 } },
      { name: c.inspectJoints, values: { isolate: 1, angle: 12, height: 10, bump: 1, rpm: 160 } },
      { name: c.traceRatios, values: { isolate: 2, rpm: 80, flow: 1 } },
    ],
    slowdown: 40,
    phaseName: c.phaseName,
    rpm: (v, m) => drive(v, m).wheel,
    readings: (v, m, t) => {
      const a = drive(v, m),
        angle = inclination(v, t.time, 1)
      return [
        [c.crankshaft, a.crank.toFixed(1), 'RPM'],
        [c.cvInput, a.wheel.toFixed(1), 'RPM'],
        [c.cvOutput, cvSpeed(a.wheel, angle).toFixed(1), 'RPM'],
        [c.rightAngle, angle.toFixed(1), '°'],
      ]
    },
    parts: {
      crank: {
        name: c.crankshaftConnection,
        category: c.longitudinalShaft,
        purpose: c.crankPurpose,
        links: c.crankLinks,
        movement: c.crankMovement,
      },
      pinion: {
        name: c.pinionAndIntermediateShaft,
        category: c.transmission,
        purpose: c.pinionPurpose,
        links: c.pinionLinks,
        movement: c.crankMovement,
      },
      differential: {
        name: c.rearDifferential,
        category: c.finalDrive,
        purpose: c.differentialPurpose,
        links: c.differentialLinks,
        movement: c.differentialMovement,
      },
      cv: {
        name: c.cvJointAndHalfShaft,
        category: c.constantVelocityCoupling,
        purpose: c.cvPurpose,
        links: c.cvLinks,
        movement: c.cvMovement,
      },
      hub: {
        name: c.rearHub,
        category: c.rotatingBearing,
        purpose: c.hubPurpose,
        links: c.hubLinks,
        movement: c.hubMovement,
      },
      wheel: {
        name: c.rearWheels,
        category: c.inputOrOutput,
        purpose: c.wheelPurpose,
        links: c.wheelLinks,
        movement: c.wheelMovement,
      },
      arms: {
        name: c.suspensionArms,
        category: c.teachingModel,
        purpose: c.armsPurpose,
        links: c.armsLinks,
        movement: c.armsMovement,
      },
      transmission: {
        name: c.dualClutchTransmission,
        mode: 'real',
        category: c.illustrativeBlock,
        purpose: c.transmissionPurpose,
        links: c.transmissionLinks,
        movement: c.transmissionMovement,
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
