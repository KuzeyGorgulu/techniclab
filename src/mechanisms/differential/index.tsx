import { differentialCopy } from '../../i18n/differentialCopy'
import { localize, type Language } from '../../i18n/messages'
import { usePreferences } from '../../preferences'
import type { MechanismDefinition, Mode, Values } from '../../core/types'
import { Scene } from './Scene'
import { adjust, speeds } from './model'

function Diagram({ values: v, mode }: { values: Values; mode: Mode }) {
  const { language } = usePreferences()
  const c = localize(differentialCopy, language)
  const turn = v.turn - 1
  const special = Math.abs(v.split) >= Math.abs(2 * speeds(v, mode).carrier) && v.split !== 0
  const bend = turn * Math.min(69, 18 + 126 / v.radius)
  return (
    <div className="route">
      <svg viewBox="0 0 110 66" width="108" fill="none">
        {[-1, 1].map((s) => (
          <g key={s}>
            <path d={`M${55 + s * 13} 62 q0 -34 ${-bend * 0.56} -49`} stroke="var(--road)" strokeWidth="24" />
          </g>
        ))}
        {[-1, 1].map((s) => (
          <g key={s}>
            <path
              d={`M${55 + s * 14} 62 q0 -34 ${-bend * 0.56} ${-49 - 5 * s * turn}`}
              stroke={s < 0 ? 'var(--signal)' : 'var(--force)'}
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <rect
              x={51 + s * 14}
              y={44}
              width="8"
              height="16"
              rx="2"
              fill="var(--panel)"
              stroke={s < 0 ? 'var(--signal)' : 'var(--force)'}
            />
          </g>
        ))}
        <path d="M46 52h18" stroke="var(--muted)" strokeWidth="3" />
      </svg>
      <span>
        {special
          ? c.benchTest
          : turn === 0
            ? c.straightRoad
            : (turn === 1 ? c.left : c.right) + ' · ' + v.radius.toLocaleString(language) + ' m'}
      </span>
    </div>
  )
}
export function differential(language: Language): MechanismDefinition {
  const c = localize(differentialCopy, language)
  return {
    id: 'differential',
    name: c.differential,
    subtitle: c.subtitle,
    camera: [7, 7.7, 13.2],
    floor: -1.71,
    Scene,
    Diagram,
    initialPreset: c.gentleTurn,
    caption: (v, m) =>
      m === 'technic'
        ? c.technicCaption
        : c.engineeringCaption + (v.lsd ? c.limitedSlip : c.openDifferential),
    modeChange: (v, m) => (v.rpm === 0 ? v : adjust(v, 'mode', m)),
    defaults: { rpm: 100, split: 40, turn: 2, radius: 4.2, shell: 9, highlight: 0, lsd: 0 },
    controls: [
      { key: 'rpm', label: c.inputSpeed, min: -200, max: 200, unit: 'RPM' },
      { key: 'split', label: c.wheelSpeedDifference, min: -400, max: 400, unit: 'RPM' },
      { key: 'turn', label: c.turnDirection, min: 0, max: 2, options: [c.right, c.straight, c.left] },
      {
        key: 'radius',
        label: c.illustrativeRadius,
        min: 1,
        max: 60,
        step: 0.1,
        unit: 'm',
        show: (v) => v.turn !== 1,
      },
      { key: 'shell', label: c.housingOpacity, min: 0, max: 100, unit: '%' },
      { key: 'highlight', label: c.highlightGears, min: 0, max: 1, toggle: true },
      {
        key: 'lsd',
        label: c.limitedSlipOverlay,
        min: 0,
        max: 1,
        toggle: true,
        show: (_, m) => m === 'real',
        hint: c.lsdHint,
      },
    ],
    presets: [
      { name: c.straightRoad, values: { rpm: 100, split: 0, turn: 1 } },
      { name: c.gentleTurn, values: { rpm: 100, split: 40, turn: 2, radius: 4.2 }, mode: 'technic' },
      { name: c.gentleTurn, values: { rpm: 110, split: 12, turn: 2, radius: 4.2 }, mode: 'real' },
      { name: c.tightTurn, values: { rpm: 100, split: 110, turn: 2, radius: 1.5 }, mode: 'technic' },
      { name: c.tightTurn, values: { rpm: 110, split: 33, turn: 2, radius: 1.5 }, mode: 'real' },
      { name: c.oneWheelHeld, values: { rpm: 100, split: 200, turn: 2 }, mode: 'technic' },
      { name: c.oneWheelHeld, values: { rpm: 110, split: 60, turn: 2 }, mode: 'real' },
      { name: c.carrierHeld, values: { rpm: 0, split: 150, turn: 2 } },
    ],
    slowdown: 24,
    phaseName: c.phaseName,
    adjust,
    rpm: (v, m) => speeds(v, m).carrier,
    auxRpm: (v) => v.split / 2,
    readings: (v, m) => {
      const s = speeds(v, m)
      return [
        [c.leftWheel, s.left.toFixed(1).replace('.0', ''), 'RPM'],
        [c.carrier, s.carrier.toFixed(1).replace('.0', ''), 'RPM'],
        [c.rightWheel, s.right.toFixed(1).replace('.0', ''), 'RPM'],
        [c.pinion, s.pinion.toFixed(1).replace('.0', ''), 'RPM'],
      ]
    },
    parts: {
      left: {
        name: c.leftWheelLabel,
        category: c.inputOutput,
        purpose: c.leftPurpose,
        links: c.leftLinks,
        movement: c.leftMovement,
      },
      right: {
        name: c.rightWheelLabel,
        category: c.inputOutput,
        purpose: c.rightPurpose,
        links: c.rightLinks,
        movement: c.rightMovement,
      },
      axle: {
        name: c.halfShaft,
        category: c.transmission,
        purpose: c.axlePurpose,
        links: c.axleLinks,
        movement: c.axleMovement,
      },
      carrier: {
        name: c.carrier,
        category: c.rotatingCage,
        purpose: c.carrierPurpose,
        links: c.carrierLinks,
        movement: c.carrierMovement,
      },
      side: {
        name: c.sideGears,
        category: c.bevelGearPair,
        purpose: c.sidePurpose,
        links: c.sideLinks,
        movement: c.sideMovement,
      },
      spider: {
        name: c.spiderGear,
        category: c.bevelGear,
        purpose: c.spiderPurpose,
        links: c.spiderLinks,
        movement: c.spiderMovement,
      },
      ring: {
        name: c.ringGear,
        category: c.finalDrive,
        purpose: c.ringPurpose,
        links: c.ringLinks,
        movement: c.ringMovement,
      },
      pinion: {
        name: c.pinion,
        category: c.finalDrive,
        purpose: c.pinionPurpose,
        links: c.pinionLinks,
        movement: c.pinionMovement,
      },
      housing: {
        name: c.housingCutaway,
        category: c.teachingModel,
        purpose: c.housingPurpose,
        links: c.housingLinks,
        movement: c.housingMovement,
      },
      frame: {
        name: c.supportFrame,
        category: c.support,
        purpose: c.framePurpose,
        links: c.frameLinks,
        movement: c.housingMovement,
      },
      lsd: {
        name: c.limitedSlipExample,
        category: c.teachingModel,
        purpose: c.lsdPurpose,
        links: c.lsdLinks,
        movement: c.lsdMovement,
        mode: 'real',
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
