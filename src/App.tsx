import { Suspense, useEffect } from 'react'
import { ArrowUpRight, Boxes, Moon, Plus, Sun } from 'lucide-react'
import { models } from './models'
import { usePreferences } from './preferences'

function TopBar() {
  const { language, theme, setLanguage, setTheme, ui } = usePreferences()
  const themeLabel = theme === 'dark' ? ui.light : ui.dark
  return (
    <header className="topbar">
      <a className="brand" href="./" aria-label={`TechnicLab · ${ui.library}`}>
        <i aria-hidden="true" />
        <b>
          Technic<span>Lab</span>
        </b>
      </a>
      <a className="production" href="https://qzeybei.com" target="_blank" rel="noreferrer">
        {ui.productionPrefix}
        <span className="wordmark">
          <img src="/qzeybei.png" alt="Qzeybei" />
        </span>
        {ui.productionSuffix}
      </a>
      <div className="preferences">
        <div className="seg languages" role="group" aria-label={ui.language}>
          {(['en', 'tr'] as const).map((lang) => (
            <button
              key={lang}
              aria-label={lang === 'en' ? 'English' : 'Türkçe'}
              lang={lang}
              aria-pressed={language === lang}
              onClick={() => setLanguage(lang)}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          className="theme-toggle"
          aria-label={themeLabel}
          title={themeLabel}
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>
    </header>
  )
}

function Library() {
  const { ui } = usePreferences()
  return (
    <main className="library">
      <div className="library-heading">
        <h1>{ui.library}</h1>
        <p>{ui.libraryIntro}</p>
      </div>
      <div className="model-grid">
        {models.map((model) => (
          <a key={model.id} href={`?model=${model.id}`} className="model-card">
            <div className="model-preview">
              <div className="drawing-meta">
                <span>{model.series}</span>
                <span>{model.scale}</span>
              </div>
              <img src={model.image} alt="" width="500" height="244" />
            </div>
            <div className="model-details">
              <span className="set-number">
                {ui.set} {model.set}
              </span>
              <h2>{model.name}</h2>
              <div className="model-actions">
                <span>
                  <Boxes size={16} />
                  {model.mechanismCount} {ui.mechanismCount}
                </span>
                <strong>
                  {ui.open}
                  <ArrowUpRight size={17} />
                </strong>
              </div>
            </div>
          </a>
        ))}
        <section className="placeholder-card">
          <div className="empty-preview" aria-hidden="true">
            <Plus size={34} strokeWidth={1} />
          </div>
          <div>
            <h2>{ui.add}</h2>
            <p>{ui.soon}</p>
          </div>
        </section>
      </div>
    </main>
  )
}

export default function App() {
  const { ui } = usePreferences()
  const query = new URLSearchParams(location.search)
  const legacy = ['mechanism', 'm', 'mode', 'phase', 'explode'].some((key) => query.has(key))
  const model = models.find((item) => item.id === (query.get('model') ?? (legacy ? 'ford-gt' : null)))
  useEffect(() => {
    document.title = `TechnicLab · ${model ? model.name + ' ' + model.set : ui.library}`
  }, [model, ui])
  return (
    <>
      <TopBar />
      {model ? (
        <Suspense fallback={<main className="loading">{ui.loading}</main>}>
          <model.Workspace />
        </Suspense>
      ) : (
        <Library />
      )}
    </>
  )
}
