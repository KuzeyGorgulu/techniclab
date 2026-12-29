import {
  BookOpen,
  Boxes,
  ChevronRight,
  CircleCheck,
  Component,
  ExternalLink,
  Layers3,
  SlidersHorizontal,
} from 'lucide-react'
import type { Control, MechanismDefinition, Mode, Values, VehicleProfile, Preset } from './types'
import { useEffect, type CSSProperties } from 'react'
import { Icon } from './icons'

export const tabs = ['Kontrol', 'Parça', 'Öğren', 'Yapım']
const symbols = [SlidersHorizontal, Component, BookOpen, Layers3]
export function Range({
  min,
  max,
  value,
  step = 1,
  label,
  set,
}: {
  min: number
  max: number
  value: number
  step?: number
  label: string
  set: (val: number) => void
}) {
  return (
    <input
      type="range"
      aria-label={label}
      min={min}
      max={max}
      step={step}
      value={value}
      style={{ '--percent': ((value - min) * 100) / (max - min) + '%' } as CSSProperties}
      onChange={(e) => set(e.target.valueAsNumber)}
    />
  )
}
function Input({ c, value, set }: { c: Control; value: number; set: (val: number) => void }) {
  return (
    <div className="parameter">
      <div className="row">
        <label>{c.label}</label>
        {c.toggle ? (
          <button
            className="switch"
            role="switch"
            aria-label={c.label}
            aria-checked={!!value}
            onClick={() => set(+!value)}
          >
            <i />
          </button>
        ) : (
          !c.options && (
            <output>
              {value.toLocaleString('tr-TR')} {c.unit}
            </output>
          )
        )}
      </div>
      {c.options ? (
        <div className="seg small">
          {c.options.map((o, i) => (
            <button key={o} aria-pressed={value === i + c.min} onClick={() => set(i + c.min)}>
              {o}
            </button>
          ))}
        </div>
      ) : (
        !c.toggle && <Range label={c.label} min={c.min} max={c.max} step={c.step} value={value} set={set} />
      )}
      {c.hint && <small>{c.hint}</small>}
    </div>
  )
}
export function Sources({ profile }: { profile: VehicleProfile }) {
  return (
    <div className="sources">
      {profile.sources.map(([label, href]) => (
        <a key={href} href={href} target="_blank" rel="noreferrer">
          {label}
          <ExternalLink size={14} />
        </a>
      ))}
    </div>
  )
}
type Props = {
  profile: VehicleProfile
  d: MechanismDefinition
  mode: Mode
  values: Values
  tab: number
  selected: string
  setTab: (i: number) => void
  select: (id: string) => void
  switchTo: (d: MechanismDefinition) => void
  set: (c: Control, n: number) => void
  preset: (p: Preset) => void
  current: string
  explode: number
  setExplode: (n: number) => void
}
export function Panel({
  profile,
  d,
  mode,
  values,
  tab,
  selected,
  setTab,
  select,
  switchTo,
  set,
  preset,
  current,
  explode,
  setExplode,
}: Props) {
  const part = d.parts[selected],
    build = d.build
  useEffect(() => {
    const list = document.querySelector<HTMLElement>('.mechanisms')
    const active = list?.querySelector<HTMLElement>('[aria-current=true]')
    if (!list || !active) return
    const center = () => {
      if (list.scrollWidth > list.clientWidth) {
        list.scrollLeft +=
          active.getBoundingClientRect().left -
          list.getBoundingClientRect().left -
          (list.clientWidth - active.clientWidth) / 2
      }
    }
    const resize = new ResizeObserver(center)
    resize.observe(list)
    // Font loading can change button widths without changing the width of the scroll area.
    for (const item of list.children) resize.observe(item)
    center()
    return () => resize.disconnect()
  }, [d])
  return (
    <aside>
      <nav>
        <h2>
          Mekanizmalar <span>{String(profile.mechanisms.length).padStart(2, '0')}</span>
        </h2>
        <div className="mechanisms">
          {profile.mechanisms.map((item) => (
            <button key={item.id} data-id={item.id} aria-current={d === item} onClick={() => switchTo(item)}>
              <Icon id={item.id} />
              {item.name}
              {d === item && <ChevronRight size={16} />}
            </button>
          ))}
        </div>
      </nav>
      <div className="tabs" role="tablist">
        {tabs.map((name, i) => {
          const Symbol = symbols[i]
          return (
            <button key={i} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}>
              <Symbol size={15} />
              {name}
            </button>
          )
        })}
      </div>
      <section className="content" key={tab + d.id + mode}>
        {tab === 0 && (
          <>
            <h2>Hazır deneyler</h2>
            <div className="presets">
              {d.presets
                .filter((p) => !p.mode || p.mode === mode)
                .map((p) => (
                  <button key={p.name} aria-pressed={p.name === current} onClick={() => preset(p)}>
                    {p.name}
                  </button>
                ))}
            </div>
            <div className="rule" />
            <h2>Parametreler</h2>
            {d.controls
              .filter((c) => !c.show || c.show(values, mode))
              .map((c) => (
                <Input key={c.key} c={c} value={values[c.key]} set={(n) => set(c, n)} />
              ))}
            <div className="rule" />
            <Input
              c={{ min: 0, max: 100, key: 'explode', label: 'Patlatma miktarı', unit: '%' }}
              value={Math.round(explode * 100)}
              set={(n) => setExplode(n / 100)}
            />
            <small>Öğretici yaklaşım · Girdiler ve görsel ölçek temsilidir.</small>
          </>
        )}
        {tab === 1 && (
          <>
            <h2>Parça inceleme</h2>
            {part ? (
              <article>
                <span className="badge">{part.category}</span>
                <h3>{part.name}</h3>
                <p>{part.purpose}</p>
                <h4>Etkileştiği parçalar</h4>
                <p>{part.links}</p>
                <h4>Hareket tipi</h4>
                <p>{part.movement}</p>
              </article>
            ) : (
              <p>İşlevini ve bağlantılarını görmek için modelden veya listeden bir parça seç.</p>
            )}
            <div className="rule" />
            <h2>Parçalar</h2>
            {Object.entries(d.parts)
              .filter(([, p]) => !p.mode || p.mode === mode)
              .map(([key, p]) => (
                <button
                  className="part"
                  key={key}
                  aria-pressed={selected === key}
                  onClick={() => select(key)}
                >
                  <Boxes size={15} />
                  {p.name}
                </button>
              ))}
          </>
        )}
        {tab === 2 && (
          <article>
            {(['what', 'why', 'how', 'physics', 'difference', 'experiment'] as const).map((key, i) => (
              <div key={key}>
                <h4>
                  {
                    [
                      'Nedir?',
                      'Neden kullanılır?',
                      'Nasıl çalışır?',
                      'Fizik ilkesi',
                      'Set ve gerçek araç',
                      'Dene ve gözlemle',
                    ][i]
                  }
                </h4>
                <p>{d.learn[key]}</p>
              </div>
            ))}
            <h4>Kaynaklar</h4>
            <Sources profile={profile} />
          </article>
        )}
        {tab === 3 && (
          <article>
            <span className="badge">Kılavuz · {build.pages}</span>
            <h3>{build.stage}</h3>
            <ol>
              {build.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <h4>Montajda dikkat</h4>
            <p>{build.caution}</p>
            <h4>
              <CircleCheck size={15} /> Hareket kontrolü
            </h4>
            <p>{build.check}</p>
          </article>
        )}
      </section>
    </aside>
  )
}
