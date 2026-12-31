import { engineCopy } from '../../i18n/engineCopy'
import { localize, type Language } from '../../i18n/messages'
import type { MechanismDefinition, PartInfo } from '../../core/types'
import { cylinderState } from './model'
import { Scene } from './Scene'

export function engine(language: Language): MechanismDefinition {
  const c = localize(engineCopy, language)
  const pistons: Record<string, PartInfo> = Object.fromEntries(
    Array.from({ length: 6 }, (_, i) => [
      'p' + (i + 1),
      {
        name: 'Piston ' + (i + 1),
        category: i < 3 ? c.bankA : c.bankB,
        purpose: c.pistonPurpose,
        links: c.pistonLinks,
        movement: c.pistonMovement,
      },
    ]),
  )
  return {
    id: 'engine',
    name: c.v6Engine,
    subtitle: c.subtitle,
    Scene,
    camera: [8, 5.9, 10.6],
    floor: -1.74,
    caption: (_, m) => (m === 'real' ? c.engineeringCaption : c.technicCaption),
    defaults: { rpm: 1200, isolate: 0, hide: 0, opacity: 14, pistons: 0, crank: 0 },
    controls: [
      {
        key: 'rpm',
        label: c.crankshaftSpeed,
        min: 0,
        max: 3600,
        step: 50,
        unit: 'RPM',
        hint: c.rpmHint,
      },
      {
        key: 'isolate',
        label: c.isolateCylinder,
        min: 0,
        max: 6,
        options: [c.all, '1', '2', '3', '4', '5', '6'],
      },
      { key: 'hide', label: c.hideCylinderWalls, min: 0, max: 1, toggle: true },
      { key: 'opacity', label: c.blockOpacity, min: 0, max: 70, unit: '%', show: (v) => !v.hide },
      { key: 'pistons', label: c.highlightPistons, min: 0, max: 1, toggle: true },
      { key: 'crank', label: c.highlightCrankshaft, min: 0, max: 1, toggle: true },
    ],
    presets: [
      { name: c.sixPistons, values: { isolate: 0, hide: 0, rpm: 1200, pistons: 0, crank: 0 } },
      { name: c.topDeadCentre, values: { isolate: 1, hide: 0 }, phase: 0, play: false },
      { name: c.bottomDeadCentre, values: { isolate: 1, hide: 0 }, phase: 180, play: false },
      { name: c.connectingRodAngle, values: { isolate: 1, hide: 1 }, phase: 90, play: false },
      { name: c.slowRevolution, values: { isolate: 0, hide: 1, rpm: 300, crank: 1 } },
    ],
    slowdown: 100,
    phaseName: c.phaseName,
    rpm: (v) => v.rpm,
    readings: (v, m, t, selected) => {
      const index = (v.isolate || (/^p[1-6]$/.test(selected) ? Number(selected[1]) : 1)) - 1
      const p = cylinderState(t.phase, index, m)
      const deg = Math.round(((t.phase * 180) / Math.PI) % 360)
      return [
        [c.crankshaft, String(deg), '°'],
        [c.speed, String(v.rpm), 'RPM'],
        [
          'P' + (index + 1) + c.fromBdc,
          (p.strokeFraction * (m === 'real' ? 86.7 : 100)).toFixed(1),
          m === 'real' ? 'mm' : '%',
        ],
        [
          'Piston ' + (index + 1),
          { ÜÖN: c.tdc, AÖN: c.bdc, İniyor: c.falling, Çıkıyor: c.rising }[p.direction] ?? p.direction,
        ],
      ]
    },
    parts: {
      ...pistons,
      rods: {
        name: c.connectingRod,
        category: c.linkage,
        purpose: c.rodsPurpose,
        links: c.rodsLinks,
        movement: c.rodsMovement,
      },
      crank: {
        name: c.crankshaftAndPins,
        category: c.eccentricMechanism,
        purpose: c.crankPurpose,
        links: c.crankLinks,
        movement: c.crankMovement,
      },
      shaft: {
        name: c.driveShaft,
        category: c.inputOrOutput,
        purpose: c.shaftPurpose,
        links: c.shaftLinks,
        movement: c.shaftMovement,
      },
      block: {
        name: c.cylinderBlock,
        category: c.guideSurface,
        purpose: c.blockPurpose,
        links: c.blockLinks,
        movement: c.blockMovement,
      },
      frame: {
        name: c.crankshaftBearings,
        category: c.support,
        purpose: c.framePurpose,
        links: c.frameLinks,
        movement: c.blockMovement,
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
