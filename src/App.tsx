import { useEffect, useRef, useState } from 'react'
import {
  BadgeCheck,
  BookOpen,
  Box,
  Boxes,
  ChevronRight,
  Cpu,
  Expand,
  Focus,
  Grid3X3,
  Maximize,
  Minimize,
  Mouse,
  Pause,
  Play,
  RotateCcw,
  StepForward,
  Tags,
  X,
} from 'lucide-react'
import { Panel, Range, Sources } from './core/Panel'
import { Viewport, Axes } from './core/Viewport'
import type { Control, MechanismDefinition, Mode, MotionRef, Preset, Values } from './core/types'
import { ford as profile } from './vehicle'
import { clamp, limit, radians, seek } from './core/motion'
import '@fontsource-variable/inter'
import '@fontsource/ibm-plex-mono/latin-500.css'
import '@fontsource/ibm-plex-mono/latin-ext-500.css'
import './theme.css'

const query = new URLSearchParams(location.search)
const initial =
  profile.mechanisms.find((d) => d.id === (query.get('mechanism') ?? query.get('m'))) ?? profile.mechanisms[0]
const initialMode: Mode = query.get('mode') === 'real' ? 'real' : 'technic'
const initialPhase = clamp(Number(query.get('phase')), 0, 360) * radians

type Display = {
  d: MechanismDefinition
  v: Values
  mode: Mode
  motion: MotionRef
  selected: string
  speed: number
  manual: (angle: number) => void
  playing: boolean
  play: () => void
  reset: () => void
  setSpeed: (n: number) => void
}
function Instruments({
  d,
  v,
  mode,
  motion,
  selected,
  speed,
  manual,
  playing,
  play,
  reset,
  setSpeed,
}: Display) {
  const [, refresh] = useState(0)
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => refresh((n) => n + 1), 125)
    return () => clearInterval(timer)
  }, [playing])
  const t = motion.current
  const angle = (t.phase === 0 && t.aux !== 0 ? t.aux : t.phase) / radians
  const deg = angle === 360 ? 360 : Math.round(((angle % 360) + 360) % 360)
  const readings = d.readings(v, mode, t, selected)
  return (
    <>
      <div className="stats" data-testid="readings">
        {readings.map(([label, value, unit], i) => (
          <div key={i}>
            <span>{label}</span>
            <strong>
              {value.replace(/^-0(?:\.0+)?$/, (n) => n.slice(1)).replace(/(\d)\.(\d)/, '$1,$2')}{' '}
              <em>{unit}</em>
            </strong>
          </div>
        ))}
      </div>
      <footer>
        <div className="playgroup">
          <button
            className="play"
            onClick={play}
            aria-label={playing ? 'Duraklat' : 'Oynat'}
            title="Oynat / Duraklat (Boşluk)"
          >
            {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
          </button>
          <button title="Sıfırla" aria-label="Sıfırla" onClick={reset}>
            <RotateCcw />
          </button>
          <button title="15° ilerle" aria-label="15° ilerle" onClick={() => manual((deg + 15) % 360)}>
            <StepForward />
          </button>
        </div>
        <div className="phase" title={d.phaseName ?? 'Faz'}>
          <Range value={deg} min={0} max={360} set={manual} label={d.phaseName ?? 'Faz'} />
          <output>{deg}°</output>
        </div>
        <div className="seg speeds">
          {[0.25, 0.5, 1, 2].map((n) => (
            <button key={n} onClick={() => setSpeed(n)} aria-pressed={n === speed}>
              {n.toLocaleString('tr-TR')}×
            </button>
          ))}
        </div>
        <div className="slow" title="Fiziksel devir bu katsayıya bölünür ve oynatma hızıyla çarpılır.">
          Yavaşlatma <b>1/{d.slowdown}</b>
        </div>
      </footer>
    </>
  )
}
function defaultsFor(d: MechanismDefinition, mode: Mode) {
  const values = { ...d.defaults }
  return limit(d, mode === 'real' && d.modeChange ? d.modeChange(values, mode) : values)
}
export default function App() {
  const [d, switchD] = useState(initial),
    [mode, setMode] = useState(initialMode)
  const [values, update] = useState<Values>(() => defaultsFor(d, initialMode))
  const [current, setCurrent] = useState(initial.initialPreset ?? '')
  const [explode, setExplode] = useState(clamp(Number(query.get('explode')), 0, 1))
  const [tab, setTab] = useState(0),
    [selected, choose] = useState('')
  const [grid, setGrid] = useState(true),
    [labels, setLabels] = useState(true),
    [home, setHome] = useState(0)
  const [playing, pause] = useState(false),
    [speed, setSpeed] = useState(1),
    [full, fullscreen] = useState(false)
  const motion = useRef(seek(d, values, mode, initialPhase))
  const experiments = useRef(
    new Map<
      string,
      { values: Values; mode: Mode; pose: MotionRef['current']; preset: string; explode: number }
    >(),
  )
  const dialog = useRef<HTMLDialogElement>(null)
  const [, revise] = useState(0)
  function select(id: string) {
    choose(id)
    if (id) {
      setTab(1)
      document.querySelector('.content')?.scrollTo(0, 0)
    }
  }
  function set(c: Control, n: number) {
    const next = limit(d, { ...values, [c.key]: n })
    const adjusted = d.adjust ? limit(d, d.adjust(next, c.key, mode)) : next
    update(adjusted)
    setCurrent('')
    if (c.manual) {
      pause(false)
      motion.current = seek(d, adjusted, mode, 0)
    }
  }
  function preset(p: Preset) {
    const next = limit(d, { ...values, ...p.values })
    motion.current = seek(d, next, mode, (p.phase ?? 0) * radians)
    update(next)
    setCurrent(p.name)
    pause(p.play ?? true)
  }
  function reset(next = d) {
    const defaults = defaultsFor(next, mode)
    update(defaults)
    pause(false)
    choose('')
    setTab(0)
    setExplode(0)
    setHome((n) => n + 1)
    motion.current = seek(next, defaults, mode, 0)
    setCurrent(next.initialPreset ?? '')
    if (next === d) setSpeed(1)
  }
  function switchTo(next: MechanismDefinition) {
    if (d === next) return
    experiments.current.set(d.id, { values, mode, pose: motion.current, preset: current, explode })
    const saved = experiments.current.get(next.id)
    reset(next)
    if (saved) {
      const switched = saved.mode !== mode
      update(
        switched && next.modeChange ? limit(next, next.modeChange({ ...saved.values }, mode)) : saved.values,
      )
      motion.current = saved.pose
      setCurrent(switched ? '' : saved.preset)
      setExplode(saved.explode)
    }
    switchD(next)
  }
  function changeMode(m: Mode) {
    if (m === mode) return
    if (d.modeChange) update(limit(d, d.modeChange({ ...values }, m)))
    setMode(m)
    choose('')
    setCurrent('')
  }
  function manual(deg: number) {
    pause(false)
    motion.current = seek(d, values, mode, deg * radians)
    revise((n) => n + 1)
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        e.code === 'Space' &&
        !dialog.current?.open &&
        !(e.target as HTMLElement)?.matches('input,button,select')
      ) {
        e.preventDefault()
        pause((p) => !p)
      }
    }
    const sync = () => fullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', sync)
    window.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('fullscreenchange', sync)
      window.removeEventListener('keydown', key)
    }
  }, [])
  return (
    <>
      <header>
        <div className="brand">
          <img src="/logo.svg" alt="" />
          <b>
            Technic<span>Lab</span>
          </b>
        </div>
        <div className="crumb">
          {profile.name}
          <ChevronRight size={15} />
          <span>{d.name}</span>
        </div>
        <div className="seg modes">
          <button onClick={() => changeMode('technic')} aria-pressed={mode === 'technic'}>
            <Box />
            Technic
          </button>
          <button onClick={() => changeMode('real')} aria-pressed={mode === 'real'}>
            <Cpu />
            Gerçek Mühendislik
          </button>
        </div>
        <button
          className="source"
          aria-label="Kaynaklar"
          title="Kaynaklar"
          onClick={() => dialog.current?.showModal()}
        >
          <BookOpen />
          <span>Kaynaklar</span>
        </button>
        <button
          className="screen"
          title="Tam ekran"
          aria-label="Tam ekran"
          onClick={() => (full ? document.exitFullscreen() : document.documentElement.requestFullscreen())}
        >
          {full ? <Minimize /> : <Maximize />}
        </button>
      </header>
      <main>
        <div className="workspace">
          <div className="stage">
            <Viewport
              {...{ d, mode, values, selected, explode, motion, playing, speed, grid, labels, select, home }}
            />
            <div className="heading">
              <div className="title">
                <h1>{d.name}</h1>
                <span className={mode === 'technic' ? 'verified' : 'real'}>
                  <BadgeCheck size={14} />
                  {mode === 'technic' ? 'Sette doğrulandı' : 'Gerçek araç verisi'}
                </span>
              </div>
              <p>{mode === 'technic' ? d.subtitle : 'Temsili gerçek mühendislik modeli · Ford GT'}</p>
              {d.caption && <div className="formula">{d.caption(values, mode)}</div>}
            </div>
            <div className="tools">
              <button
                title="Kamerayı sıfırla"
                aria-label="Kamerayı sıfırla"
                onClick={() => setHome((n) => n + 1)}
              >
                <Focus />
              </button>
              <button title="Izgara" aria-label="Izgara" aria-pressed={grid} onClick={() => setGrid(!grid)}>
                <Grid3X3 />
              </button>
              <button
                title="Parça etiketleri"
                aria-label="Parça etiketleri"
                aria-pressed={labels}
                onClick={() => setLabels(!labels)}
              >
                <Tags />
              </button>
              <button
                title="Patlatılmış görünüm"
                aria-label="Patlatılmış görünüm"
                aria-pressed={explode > 0}
                onClick={() => setExplode(explode ? 0 : 0.65)}
              >
                <Expand />
              </button>
            </div>
            {explode > 0 && (
              <div className="explode">
                <Boxes size={17} />
                <span>Bağlantılar geçici olarak ayrıldı</span>
                <Range
                  min={0}
                  max={100}
                  label="Patlatma"
                  set={(n) => setExplode(n / 100)}
                  value={Math.round(100 * explode)}
                />
                <button onClick={() => setExplode(0)} aria-label="Birleştir">
                  <X size={16} />
                </button>
              </div>
            )}
            {grid && <Axes />}
            {d.Diagram && <d.Diagram {...{ values, mode }} />}
            <div className="tip">
              <Mouse size={14} /> Sürükle · Döndür <i /> Tekerlek · Yakınlaştır <i /> Sağ tuş · Kaydır
            </div>
          </div>
          <Instruments
            {...{
              d,
              mode,
              v: values,
              motion,
              selected,
              speed,
              manual,
              playing,
              play: () => pause(!playing),
              reset: () => reset(),
              setSpeed,
            }}
          />
        </div>
        <Panel
          {...{
            d,
            profile,
            mode,
            values,
            tab,
            setTab,
            selected,
            select,
            switchTo,
            set,
            preset,
            current,
            explode,
            setExplode,
          }}
        />
      </main>
      <dialog ref={dialog}>
        <button aria-label="Kapat" className="close" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        <h3>Kaynaklar ve doğruluk</h3>
        <p>
          Sette doğrulandı · Kılavuzdaki işlev ve bağlantı düzeni esas alınır. LEGO 1.468, Brickset 1.466
          parça bildiriyor.
        </p>
        <p>
          Gerçek araç verisi · 2017 Avrupa teknik föyü ile 2022 kullanım kılavuzu ayrı kaynaklardır. 2017
          değerleri 2022 için kesin kabul edilmemelidir.
        </p>
        <p>
          Öğretici yaklaşım · Geometri, renkler ve deney parametreleri temsilidir. Sayısal CAD doğrulaması
          yapılmadı.
        </p>
        <Sources profile={profile} />
      </dialog>
    </>
  )
}
