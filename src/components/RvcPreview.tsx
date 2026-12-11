import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { rvcPreview } from '../data/content'
import { EASE } from '../lib/motion'
import { useRvcVersion } from '../lib/useRvcVersion'

const TICK_MS = 3400

function RvcLogo({ size = 20 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
      className="rvcui-logo-svg"
    >
      <polygon points="13,11 13,22.6 36,22.6" fill="currentColor" />
      <polygon points="15,25.4 15,37 38,25.4" fill="currentColor" />
    </svg>
  )
}

export function RvcPreview() {
  const version = useRvcVersion().replace(/^v/, '')
  const reducedMotion = useReducedMotion()
  const [index, setIndex] = useState(() => (reducedMotion ? 2 : 0))
  const [paused, setPaused] = useState(() => Boolean(reducedMotion))
  const [copiedPath, setCopiedPath] = useState(false)
  const [inView, setInView] = useState(true)
  const [pageVisible, setPageVisible] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = containerRef.current
    if (!element || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setInView(entry.isIntersecting)
      },
      { threshold: 0.15 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onVisibilityChange = () => setPageVisible(!document.hidden)
    onVisibilityChange()
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [])

  useEffect(() => {
    if (reducedMotion || paused || !inView || !pageVisible) return

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % rvcPreview.screens.length)
    }, TICK_MS)

    return () => window.clearInterval(timer)
  }, [inView, pageVisible, paused, reducedMotion])

  const currentScreen = rvcPreview.screens[index]

  const selectStep = (nextIndex: number) => {
    setIndex(nextIndex)
    setPaused(true)
    setCopiedPath(false)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLButtonElement) return

    if (event.key === ' ') {
      event.preventDefault()
      setPaused((prev) => !prev)
    } else if (/^[1-4]$/.test(event.key)) {
      event.preventDefault()
      selectStep(Number(event.key) - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      selectStep((index + 1) % rvcPreview.screens.length)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      selectStep((index - 1 + rvcPreview.screens.length) % rvcPreview.screens.length)
    }
  }

  return (
    <div
      ref={containerRef}
      className="rvcui"
      role="region"
      aria-label={rvcPreview.ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="rvcui-topbar">
        <div className="rvcui-brand">
          <RvcLogo size={20} />
          <span className="rvcui-brand-name">RVC</span>
          <span className="rvcui-ver">{version}</span>
        </div>

        <div className="rvcui-top-actions">
          <span className="rvcui-license-pill">
            <i aria-hidden="true" />
            Modo demonstração
          </span>
          <span className="rvcui-ghost-pill">Ajustes</span>
        </div>
      </div>

      <div className="rvcui-body">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentScreen.id}
            initial={reducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="rvcui-stage"
          >
            {currentScreen.id === 'idle' ? (
              <div className="rvcui-idle">
                <button
                  type="button"
                  className="rvcui-dropzone"
                  onClick={() => selectStep(1)}
                >
                  <span className="rvcui-drop-tile">
                    <RvcLogo size={28} />
                  </span>
                  <span className="rvcui-drop-title">Arraste um vídeo que não abre</span>
                  <span className="rvcui-drop-sub">ou clique para simular análise</span>
                  <span className="rvcui-chips">
                    {rvcPreview.idleChips.map((chip) => (
                      <span key={chip} className="rvcui-chip">
                        {chip}
                      </span>
                    ))}
                  </span>
                </button>

                <div className="rvcui-how-grid">
                  {rvcPreview.howSteps.map((step, stepNum) => (
                    <div key={step.title} className="rvcui-how-card">
                      <div className="rvcui-how-head">
                        <span className="rvcui-how-num">{stepNum + 1}</span>
                        <span className="rvcui-how-title">{step.title}</span>
                      </div>
                      <p className="rvcui-how-body">{step.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {currentScreen.id === 'analyzing' ? (
              <div className="rvcui-panel rvcui-job">
                <div className="rvcui-job-head">
                  <div>
                    <div className="rvcui-job-title">
                      <span className="rvcui-spinner" aria-hidden="true" />
                      <span>Analisando o vídeo</span>
                    </div>
                    <div className="rvcui-file-mono">{rvcPreview.fileName}</div>
                  </div>
                  <span className="rvcui-clock">0:02</span>
                </div>

                <div className="rvcui-stages">
                  {rvcPreview.analyzingStages.map((stage) => (
                    <div
                      key={stage.label}
                      className={`rvcui-stage-row is-${stage.status}`}
                    >
                      <span className="rvcui-stage-mark" aria-hidden="true">
                        {stage.status === 'done'
                          ? '✓'
                          : stage.status === 'doing'
                            ? '●'
                            : '○'}
                      </span>
                      <span className="rvcui-stage-label">{stage.label}</span>
                      {stage.percent ? (
                        <span className="rvcui-stage-pct">{stage.percent}</span>
                      ) : null}
                    </div>
                  ))}
                </div>

                <div className="rvcui-progress-track" aria-hidden="true">
                  <div className="rvcui-progress-fill" style={{ width: '78%' }} />
                </div>

                <div className="rvcui-job-foot">
                  <span>O vídeo original não é alterado.</span>
                  <button
                    type="button"
                    className="rvcui-btn-outline"
                    onClick={() => selectStep(2)}
                  >
                    Ver diagnóstico
                  </button>
                </div>
              </div>
            ) : null}

            {currentScreen.id === 'ready' ? (
              <div className="rvcui-ready">
                <div className="rvcui-file-header">
                  <span className="rvcui-file-name">{rvcPreview.fileName}</span>
                  <span className="rvcui-pill is-amber">índice perdido</span>
                  <span className="rvcui-chip">iPhone · HEVC</span>
                </div>

                <div className="rvcui-ready-grid">
                  <div className="rvcui-panel rvcui-ready-main">
                    <div className="rvcui-big-row">
                      <span className="rvcui-big-num">{rvcPreview.duration}</span>
                      <span className="rvcui-big-sub">recuperável</span>
                    </div>

                    <div className="rvcui-tl-head">
                      <span className="rvcui-k-cap">LINHA DO TEMPO</span>
                      <span className="rvcui-k-mono">0:00 → {rvcPreview.duration}</span>
                    </div>
                    <div className="rvcui-tl-bar" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>

                    <div className="rvcui-k-cap">PRÉ-VISUALIZAÇÃO</div>
                    <div className="rvcui-shots">
                      {rvcPreview.previewStamps.map((stamp) => (
                        <div key={stamp} className="rvcui-shot">
                          <span className="rvcui-shot-play" aria-hidden="true">
                            ▶
                          </span>
                          <span className="rvcui-shot-time">{stamp}</span>
                        </div>
                      ))}
                    </div>

                    <div className="rvcui-stats">
                      {rvcPreview.statTiles.map((tile) => (
                        <div key={tile.label} className="rvcui-stat-tile">
                          <span className="rvcui-stat-label">{tile.label}</span>
                          <span className="rvcui-stat-val">{tile.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rvcui-ready-side">
                    <div className="rvcui-panel rvcui-diag-card">
                      <div className="rvcui-k-cap">DIAGNÓSTICO</div>
                      <ul className="rvcui-findings">
                        {rvcPreview.findings.map((item) => (
                          <li key={item.text}>
                            <span className="rvcui-check" aria-hidden="true">
                              ✓
                            </span>
                            <span>{item.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      className="rvcui-btn-primary"
                      onClick={() => selectStep(3)}
                    >
                      Reparar e exportar
                    </button>
                  </div>
                </div>
              </div>
            ) : null}

            {currentScreen.id === 'saved' ? (
              <div className="rvcui-ready">
                <div className="rvcui-file-header">
                  <span className="rvcui-file-name">{rvcPreview.fileName}</span>
                  <span className="rvcui-pill is-green">reparado</span>
                </div>

                <div className="rvcui-ready-grid">
                  <div className="rvcui-panel rvcui-saved-main">
                    <div className="rvcui-saved-hero">
                      <span className="rvcui-saved-badge" aria-hidden="true">
                        ✓
                      </span>
                      <div>
                        <div className="rvcui-saved-title">Vídeo salvo</div>
                        <div className="rvcui-saved-sub">
                          14:32 recuperados · som sincronizado
                        </div>
                      </div>
                    </div>

                    <div className="rvcui-saved-check">
                      <span className="rvcui-check" aria-hidden="true">
                        ✓
                      </span>
                      <span>Conferido: o arquivo novo foi lido de volta depois de salvo</span>
                    </div>

                    <div className="rvcui-k-cap">ONDE ESTÁ</div>
                    <div className="rvcui-path-row">
                      <span className="rvcui-path-box">{rvcPreview.savedPath}</span>
                      <button
                        type="button"
                        className="rvcui-btn-outline"
                        onClick={() => setCopiedPath(true)}
                      >
                        {copiedPath ? 'Copiado' : 'Copiar caminho'}
                      </button>
                    </div>
                  </div>

                  <div className="rvcui-panel rvcui-saved-side">
                    <div className="rvcui-k-cap">PRÓXIMOS PASSOS</div>
                    <button
                      type="button"
                      className="rvcui-btn-primary"
                      onClick={() => selectStep(2)}
                    >
                      Mostrar na pasta
                    </button>
                    <button
                      type="button"
                      className="rvcui-btn-outline"
                      onClick={() => selectStep(0)}
                    >
                      Reparar outro vídeo
                    </button>
                    <div className="rvcui-saved-note">
                      <span className="rvcui-check" aria-hidden="true">
                        ✓
                      </span>
                      <span>O vídeo original não foi alterado.</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="rvcui-statusbar" aria-live="polite">
        <span className={`rvcui-status-label is-${currentScreen.statusTone}`}>
          <i aria-hidden="true" />
          {currentScreen.status}
        </span>
        <span className="rvcui-privacy">{rvcPreview.privacyNote}</span>
      </div>

      <div className="rvcui-footer">
        <div className="rvcui-tabs" role="tablist" aria-label="Telas da janela do RVC">
          {rvcPreview.screens.map((scr, scrIndex) => (
            <button
              key={scr.id}
              type="button"
              role="tab"
              aria-selected={index === scrIndex}
              className={index === scrIndex ? 'rvcui-tab is-active' : 'rvcui-tab'}
              onClick={() => selectStep(scrIndex)}
            >
              {scr.label}
            </button>
          ))}
        </div>

        <div className="rvcui-steps" role="group" aria-label="Controles da demonstração do RVC">
          <button
            type="button"
            className="rvcui-step"
            onClick={() => setPaused((prev) => !prev)}
            aria-label={paused ? 'Retomar simulação' : 'Pausar simulação'}
          >
            {paused ? '▶' : '❚❚'}
          </button>
        </div>
      </div>
    </div>
  )
}
