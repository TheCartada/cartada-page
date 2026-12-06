import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  terminal,
  valeteSequence,
  type ValeteCardFrame,
  type ValeteCardStatus,
} from '../data/content'
import { EASE } from '../lib/motion'

const TICK_MS = 2800

type ScreenMode = 'run' | 'hub'
type RoleKey = 'dev' | 'qa'

type AgentCardProps = {
  role: RoleKey
  suit: string
  title: string
  frame: ValeteCardFrame
  isSelected: boolean
  detailsOpen: boolean
  onSelect: () => void
  onToggleDetails: () => void
}

function statusClass(state: ValeteCardStatus): string {
  if (state === 'COMPLETED') return 'is-ok'
  if (state === 'FAILED') return 'is-fail'
  if (state === 'RUNNING') return 'is-warn'
  return 'is-muted'
}

/**
 * Carta individual do painel do Valete (Dev ♥ ou QA ♠), espelhando
 * renderCardBody e renderLog de internal/tui/view.go e logpane.go.
 */
function AgentCard({
  role,
  suit,
  title,
  frame,
  isSelected,
  detailsOpen,
  onSelect,
  onToggleDetails,
}: AgentCardProps) {
  return (
    <div
      className={[
        'vtui-card',
        `vtui-card--${role}`,
        isSelected ? 'is-selected' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <button
        type="button"
        className="vtui-card-head"
        onClick={onSelect}
        aria-pressed={isSelected}
      >
        <span className="vtui-card-title">
          <span className="vtui-suit" aria-hidden="true">
            {suit}
          </span>
          <span className="vtui-card-role">{title}</span>
          {isSelected ? (
            <span className="vtui-selected-dot" aria-hidden="true">
              ●
            </span>
          ) : null}
        </span>
      </button>

      <div className="vtui-card-meta">
        <div className="vtui-kv">
          <span className="vtui-k">estado:</span>
          <span className={`vtui-v ${statusClass(frame.state)}`}>{frame.state}</span>
          {frame.liveTokens ? (
            <span className="vtui-k vtui-num">· {frame.liveTokens}</span>
          ) : null}
        </div>
        <div className="vtui-kv">
          <span className="vtui-k">tarefa:</span>
          <span className="vtui-v vtui-truncate">{terminal.task}</span>
        </div>
        <div className="vtui-kv">
          <span className="vtui-k">tempo:</span>
          <span className="vtui-v vtui-num">{frame.elapsed}</span>
        </div>
      </div>

      <div className="vtui-log" onClick={onSelect}>
        {frame.logs.map((line) => (
          <div key={line.text} className={`vtui-log-line is-${line.tone}`}>
            {line.text}
          </div>
        ))}
      </div>

      <button
        type="button"
        className="vtui-details-toggle"
        aria-expanded={detailsOpen}
        onClick={onToggleDetails}
      >
        <span aria-hidden="true">{detailsOpen ? '▾' : '▸'}</span>
        <span>detalhes</span>
      </button>

      {detailsOpen ? (
        <div className="vtui-details">
          <div className="vtui-kv">
            <span className="vtui-k">modelo:</span>
            <span className="vtui-v vtui-info vtui-truncate">{frame.model}</span>
          </div>
          <div className="vtui-kv">
            <span className="vtui-k">esforço:</span>
            <span className="vtui-v">{frame.effort}</span>
          </div>
          <div className="vtui-kv">
            <span className="vtui-k">cota:</span>
            <span className="vtui-v vtui-num vtui-truncate">{frame.quota}</span>
          </div>
          <div className="vtui-kv">
            <span className="vtui-k">tokens:</span>
            <span className="vtui-v vtui-num">{frame.tokens}</span>
          </div>
          <div className="vtui-kv">
            <span className="vtui-k">tentativas:</span>
            <span className="vtui-v vtui-num">{frame.attempts}</span>
          </div>
          <div className="vtui-details-recent">
            <div className="vtui-k">últimos:</div>
            <div className="vtui-v vtui-recent-line">{frame.recentNote}</div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export function ValeteTerminal() {
  const reducedMotion = useReducedMotion()
  const [screen, setScreen] = useState<ScreenMode>('run')
  const [index, setIndex] = useState(() => (reducedMotion ? valeteSequence.length - 1 : 0))
  const [paused, setPaused] = useState(() => Boolean(reducedMotion))
  const [focusedCard, setFocusedCard] = useState<RoleKey | null>(null)
  const [openDetails, setOpenDetails] = useState<{ dev: boolean; qa: boolean }>({
    dev: false,
    qa: false,
  })
  const [hubIndex, setHubIndex] = useState(0)
  const [inView, setInView] = useState(true)
  const [pageVisible, setPageVisible] = useState(true)
  const terminalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = terminalRef.current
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
    if (reducedMotion || paused || screen !== 'run' || !inView || !pageVisible) return

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % valeteSequence.length)
    }, TICK_MS)

    return () => window.clearInterval(timer)
  }, [inView, pageVisible, paused, reducedMotion, screen])

  const current = valeteSequence[index]
  const activeFocus: RoleKey = focusedCard ?? current.active

  const selectStep = (nextIndex: number) => {
    setIndex(nextIndex)
    setPaused(true)
    setFocusedCard(null)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLButtonElement) return

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setFocusedCard('dev')
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      setFocusedCard('qa')
    } else if (event.key === 'c' || event.key === 'C') {
      event.preventDefault()
      setScreen((prev) => (prev === 'run' ? 'hub' : 'run'))
    } else if (event.key === ' ') {
      event.preventDefault()
      if (screen === 'run') setPaused((prev) => !prev)
    } else if (/^[1-5]$/.test(event.key)) {
      event.preventDefault()
      setScreen('run')
      selectStep(Number(event.key) - 1)
    }
  }

  return (
    <div
      ref={terminalRef}
      className="vtui"
      role="region"
      aria-label={terminal.ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="vtui-topbar">
        <div className="vtui-brand">
          <span aria-hidden="true">♦</span>
          <span>{screen === 'run' ? 'VALETE' : terminal.hub.title}</span>
          {screen === 'run' ? <span aria-hidden="true">♣</span> : null}
        </div>

        {screen === 'run' ? (
          <div className="vtui-topbar-meta vtui-num" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`${index}-${current.headerStatus}`}
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
              >
                estado: {current.headerStatus}
              </motion.span>
            </AnimatePresence>
            <span>•</span>
            <span>tentativa {current.attempt}</span>
            <span>•</span>
            <span>total {current.totalTime}</span>
          </div>
        ) : (
          <div className="vtui-topbar-meta" aria-hidden="true">
            ♣
          </div>
        )}
      </div>

      {screen === 'run' ? (
        <div className="vtui-body">
          <div className="vtui-cards">
            <AgentCard
              role="dev"
              suit={`${terminal.cards.dev.suit}\uFE0E`}
              title={`${terminal.cards.dev.name} · ${terminal.cards.dev.adapter}`}
              frame={current.dev}
              isSelected={activeFocus === 'dev'}
              detailsOpen={openDetails.dev}
              onSelect={() => setFocusedCard('dev')}
              onToggleDetails={() =>
                setOpenDetails((prev) => ({ ...prev, dev: !prev.dev }))
              }
            />

            <AgentCard
              role="qa"
              suit={`${terminal.cards.qa.suit}\uFE0E`}
              title={`${terminal.cards.qa.name} · ${terminal.cards.qa.adapter}`}
              frame={current.qa}
              isSelected={activeFocus === 'qa'}
              detailsOpen={openDetails.qa}
              onSelect={() => setFocusedCard('qa')}
              onToggleDetails={() =>
                setOpenDetails((prev) => ({ ...prev, qa: !prev.qa }))
              }
            />
          </div>

          <div className="vtui-changes">
            <div className="vtui-changes-head">✦ RESULTADO E MUDANÇAS</div>
            <div className="vtui-changes-section">== Resultado do Dev ==</div>
            <div className="vtui-changes-summary">{current.devResultLine}</div>
            <div className="vtui-diff">
              {current.diff.map((line) => (
                <div key={line.text} className={`vtui-diff-line is-${line.kind}`}>
                  {line.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="vtui-body">
          <div className="vtui-hub-box">
            <div className="vtui-hub-hero">
              <pre className="vtui-jack" aria-hidden="true">
                {['╭─────╮', '│J ▁▁ │', '│ (••)│', '│  ♥ J│', '╰─────╯'].join('\n')}
              </pre>
              <div className="vtui-hub-id">
                <div className="vtui-hub-ver">
                  <span className="vtui-accent">Valete</span>{' '}
                  <span className="vtui-k">
                    {terminal.version.replace('Valete ', '')} · {terminal.tagline}
                  </span>
                </div>
                <div>
                  <span className="vtui-k">Dev ♥  </span>
                  <span>{terminal.hub.devLine}</span>
                </div>
                <div>
                  <span className="vtui-k">QA  ♠  </span>
                  <span>{terminal.hub.qaLine}</span>
                </div>
                <div className="vtui-k">{terminal.projectPath}</div>
              </div>
            </div>

            <div className="vtui-hub-stats">
              <div>
                <span className="vtui-k">Perfil ativo: </span>
                <span className="vtui-info vtui-bold">{terminal.hub.profile}</span>{' '}
                <span className="vtui-k">{terminal.hub.profilesSaved}</span>
              </div>
              <div>
                <span className="vtui-k">Memória QA: </span>
                <span className="vtui-ok">{terminal.hub.qaMemory}</span>
              </div>
              <div>
                <span className="vtui-k">Tarefas: </span>
                <span>{terminal.hub.tasks}</span>
              </div>
            </div>

            <div className="vtui-hub-menu">
              <div className="vtui-warn vtui-bold">O que deseja fazer?</div>
              {terminal.hub.actions.map((action, itemIndex) => {
                const selected = hubIndex === itemIndex
                return (
                  <button
                    key={action.key}
                    type="button"
                    className={selected ? 'vtui-hub-item is-selected' : 'vtui-hub-item'}
                    onClick={() => {
                      setHubIndex(itemIndex)
                      if (action.view === 'run') setScreen('run')
                    }}
                  >
                    <span className="vtui-hub-cursor" aria-hidden="true">
                      {selected ? '▸' : ' '}
                    </span>
                    <span aria-hidden="true">{action.symbol}</span>
                    <span>{action.label}</span>
                  </button>
                )
              })}
              {terminal.hub.actions[hubIndex]?.note ? (
                <div className="vtui-hub-note">{terminal.hub.actions[hubIndex].note}</div>
              ) : null}
            </div>
          </div>
        </div>
      )}

      <div className="vtui-footer">
        <div className="vtui-tabs" role="tablist" aria-label="Telas da interface do Valete">
          <button
            type="button"
            role="tab"
            aria-selected={screen === 'run'}
            className={screen === 'run' ? 'vtui-tab is-active' : 'vtui-tab'}
            onClick={() => setScreen('run')}
          >
            Execução
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={screen === 'hub'}
            className={screen === 'hub' ? 'vtui-tab is-active' : 'vtui-tab'}
            onClick={() => setScreen('hub')}
          >
            Central
          </button>
        </div>

        {screen === 'run' ? (
          <div className="vtui-steps" role="group" aria-label="Etapas da demonstração">
            {valeteSequence.map((step, stepIndex) => (
              <button
                key={`${step.attempt}-${step.state}-${stepIndex}`}
                type="button"
                className={index === stepIndex ? 'vtui-step is-active' : 'vtui-step'}
                onClick={() => selectStep(stepIndex)}
                aria-label={`Etapa ${stepIndex + 1}: ${step.state}, tentativa ${step.attempt}`}
                aria-pressed={index === stepIndex}
              >
                {stepIndex + 1}
              </button>
            ))}
            <button
              type="button"
              className="vtui-step vtui-play"
              onClick={() => setPaused((prev) => !prev)}
              aria-label={paused ? 'Retomar simulação' : 'Pausar simulação'}
            >
              {paused ? '▶' : '❚❚'}
            </button>
          </div>
        ) : (
          <div className="vtui-keys">Enter selecionar • n nova tarefa • p perfis • c contextos</div>
        )}
      </div>
    </div>
  )
}
