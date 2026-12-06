import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  cronflowPreview,
  cronflowSequence,
  type CronJobItem,
  type CronKanbanColumnId,
} from '../data/content'
import { EASE } from '../lib/motion'

const TICK_MS = 3200

type ScreenMode = 'kanban' | 'telemetry' | 'stream'
type MetricKind = 'volume' | 'latency' | 'errors'

function CronFlowLogo({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, '')
  const g1 = `${uid}-g1`
  const g2 = `${uid}-g2`
  const g3 = `${uid}-g3`
  const g4 = `${uid}-g4`

  return (
    <svg
      className={className}
      viewBox="0 0 500 500"
      width="20"
      height="20"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={g1} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4A4E55" />
          <stop offset="100%" stopColor="#33373D" />
        </linearGradient>
        <linearGradient id={g2} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8A8E95" />
          <stop offset="100%" stopColor="#5B5F66" />
        </linearGradient>
        <linearGradient id={g3} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EEEBE4" />
          <stop offset="100%" stopColor="#B4B0A8" />
        </linearGradient>
        <linearGradient id={g4} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D9443A" />
          <stop offset="100%" stopColor="#A3231F" />
        </linearGradient>
      </defs>
      <g transform="translate(10, 0)">
        <path
          d="M 50,110 L 50,90 A 20,20 0 0 1 70,70 C 160,70 300,150 445,246 C 300,180 160,130 70,130 A 20,20 0 0 1 50,110 Z"
          fill={`url(#${g1})`}
        />
        <path
          d="M 50,205 L 50,185 A 20,20 0 0 1 70,165 C 160,165 300,210 445,248 C 300,225 160,225 70,225 A 20,20 0 0 1 50,205 Z"
          fill={`url(#${g2})`}
        />
        <path
          d="M 50,300 L 50,280 A 20,20 0 0 1 70,260 C 160,260 300,250 445,252 C 300,270 160,320 70,320 A 20,20 0 0 1 50,300 Z"
          fill={`url(#${g3})`}
        />
        <path
          d="M 50,395 L 50,375 A 20,20 0 0 1 70,355 C 160,355 300,290 445,254 C 300,340 160,415 70,415 A 20,20 0 0 1 50,395 Z"
          fill={`url(#${g4})`}
        />
        <polygon points="445,232 463,250 445,268 427,250" fill="#D9443A" />
        <circle cx="445" cy="250" r="4" fill="#F6F4EF" />
      </g>
    </svg>
  )
}

function columnLabel(col: CronKanbanColumnId): string {
  if (col === 'executing') return 'Executando'
  if (col === 'success') return 'Sucesso'
  if (col === 'failed') return 'Falhou'
  return 'Agendado'
}

function MiniJobCard({
  job,
  isSelected,
  onInspect,
}: {
  job: CronJobItem
  isSelected: boolean
  onInspect: (jobId: string, openStream?: boolean) => void
}) {
  return (
    <div
      className={[
        'cfui-card',
        `is-${job.column}`,
        isSelected ? 'is-selected' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="cfui-card-top">
        <button
          type="button"
          className="cfui-card-name"
          onClick={() => onInspect(job.id, false)}
          title={`Selecionar ${job.name}`}
        >
          {job.name}
        </button>

        <div className="cfui-card-badges">
          {job.chained ? <span className="cfui-flow-pill">⚡ fluxo</span> : null}
          <span className={`cfui-method is-${job.method.toLowerCase()}`}>{job.method}</span>
          <button
            type="button"
            className="cfui-trigger-btn"
            onClick={() => onInspect(job.id, true)}
            title="Ver execução ao vivo"
            aria-label={`Ver execução ao vivo de ${job.name}`}
          >
            ⚡
          </button>
        </div>
      </div>

      <div className="cfui-card-url cfui-truncate">{job.url}</div>

      {job.column === 'executing' ? (
        <button
          type="button"
          className="cfui-live-pill"
          onClick={() => onInspect(job.id, true)}
        >
          <span className="cfui-live-dot" aria-hidden="true" />
          <span>Executando ao vivo...</span>
          <span className="cfui-live-link">Terminal</span>
        </button>
      ) : null}

      {job.retryLabel ? (
        <div className="cfui-retry-pill">{job.retryLabel}</div>
      ) : null}

      <div className="cfui-card-foot">
        <span className="cfui-sched">⏱ {job.schedule}</span>
        <span className={`cfui-status is-${job.column}`}>
          <i aria-hidden="true" />
          {columnLabel(job.column)}
        </span>
      </div>
    </div>
  )
}

export function CronFlowPreview() {
  const reducedMotion = useReducedMotion()
  const [screen, setScreen] = useState<ScreenMode>('kanban')
  const [index, setIndex] = useState(() => (reducedMotion ? cronflowSequence.length - 1 : 0))
  const [paused, setPaused] = useState(() => Boolean(reducedMotion))
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null)
  const [metric, setMetric] = useState<MetricKind>('volume')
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
    if (
      reducedMotion ||
      paused ||
      (screen !== 'kanban' && screen !== 'stream') ||
      !inView ||
      !pageVisible
    ) {
      return
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % cronflowSequence.length)
    }, TICK_MS)

    return () => window.clearInterval(timer)
  }, [inView, pageVisible, paused, reducedMotion, screen])

  const current = cronflowSequence[index]
  const activeJobId = selectedJobId ?? current.selectedJobId
  const activeJob =
    current.jobs.find((job) => job.id === activeJobId) ?? current.jobs[0]

  const selectStep = (nextIndex: number) => {
    setIndex(nextIndex)
    setPaused(true)
    setSelectedJobId(null)
  }

  const handleInspectJob = (jobId: string, openStream?: boolean) => {
    setSelectedJobId(jobId)
    setPaused(true)
    if (openStream) setScreen('stream')
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLButtonElement) return

    if (event.key === ' ') {
      event.preventDefault()
      if (screen === 'kanban' || screen === 'stream') setPaused((prev) => !prev)
    } else if (/^[1-4]$/.test(event.key)) {
      event.preventDefault()
      if (screen === 'telemetry') setScreen('kanban')
      selectStep(Number(event.key) - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      setScreen((prev) =>
        prev === 'kanban' ? 'telemetry' : prev === 'telemetry' ? 'stream' : 'kanban',
      )
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setScreen((prev) =>
        prev === 'kanban' ? 'stream' : prev === 'stream' ? 'telemetry' : 'kanban',
      )
    }
  }

  const maxBucketValue =
    metric === 'latency'
      ? Math.max(...cronflowPreview.buckets.map((b) => b.latencyMs))
      : metric === 'errors'
        ? Math.max(...cronflowPreview.buckets.map((b) => b.failed), 1)
        : Math.max(...cronflowPreview.buckets.map((b) => b.volume))

  return (
    <div
      ref={containerRef}
      className="cfui"
      role="region"
      aria-label={cronflowPreview.ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="cfui-topbar">
        <div className="cfui-brand">
          <div className="cfui-logo-box">
            <CronFlowLogo className="cfui-logo-svg" />
          </div>
          <span className="cfui-brand-name">CRONFLOW</span>
          <span className="cfui-pro-pill">{cronflowPreview.planBadge}</span>
        </div>

        <div className="cfui-topbar-meta" aria-live="polite">
          <span className="cfui-workspace">{cronflowPreview.workspace}</span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={`${index}-${current.statusBadge}`}
              className="cfui-status-chip"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
            >
              <span className="cfui-chip-dot" aria-hidden="true" />
              {current.statusBadge}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {screen === 'kanban' ? (
        <div className="cfui-body">
          <div className="cfui-board-head">
            <div>
              <div className="cfui-panel-title">Quadro Kanban de Tarefas</div>
              <div className="cfui-panel-sub">{current.label}</div>
            </div>
            <span className="cfui-workers-pill">{current.activeWorkers}</span>
          </div>

          <div className="cfui-kanban">
            {cronflowPreview.columns.map((column) => {
              const colJobs = current.jobs.filter((job) => job.column === column.id)
              return (
                <div key={column.id} className={`cfui-col is-${column.id}`}>
                  <div className="cfui-col-head">
                    <span className="cfui-col-title">
                      <i aria-hidden="true" />
                      {column.title}
                    </span>
                    <span className="cfui-col-count">{colJobs.length}</span>
                  </div>

                  <div className="cfui-col-list">
                    {colJobs.length > 0 ? (
                      colJobs.map((job) => (
                        <MiniJobCard
                          key={job.id}
                          job={job}
                          isSelected={activeJob.id === job.id}
                          onInspect={handleInspectJob}
                        />
                      ))
                    ) : (
                      <div className="cfui-empty-col">Nenhuma tarefa neste estágio</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ) : screen === 'telemetry' ? (
        <div className="cfui-body">
          <div className="cfui-kpis">
            {cronflowPreview.kpis.map((kpi) => (
              <div key={kpi.label} className={`cfui-kpi is-${kpi.tone}`}>
                <span className="cfui-kpi-label">{kpi.label}</span>
                <span className="cfui-kpi-val">{kpi.value}</span>
                <span className="cfui-kpi-note">{kpi.note}</span>
              </div>
            ))}
          </div>

          <div className="cfui-chart-box">
            <div className="cfui-chart-head">
              <div>
                <div className="cfui-panel-title">Métricas & Telemetria Dinâmica</div>
                <div className="cfui-panel-sub">Agregação SQL por janela de 30min</div>
              </div>
              <div className="cfui-seg" role="group" aria-label="Tipo de métrica">
                {(
                  [
                    { id: 'volume', label: 'Volume' },
                    { id: 'latency', label: 'Latência' },
                    { id: 'errors', label: 'Erros' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={metric === item.id ? 'cfui-seg-btn is-active' : 'cfui-seg-btn'}
                    onClick={() => setMetric(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="cfui-bars" role="img" aria-label="Gráfico de barras de telemetria">
              {cronflowPreview.buckets.map((bucket) => {
                const raw =
                  metric === 'latency'
                    ? bucket.latencyMs
                    : metric === 'errors'
                      ? bucket.failed
                      : bucket.volume
                const heightPct =
                  raw === 0 ? 0 : Math.max(12, Math.round((raw / maxBucketValue) * 100))
                const unit = metric === 'latency' ? `${raw}ms` : `${raw}`

                return (
                  <div key={bucket.time} className="cfui-bar-col">
                    <span className="cfui-bar-val">{unit}</span>
                    <div className="cfui-bar-track">
                      <div
                        className={`cfui-bar-fill is-${metric}`}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="cfui-bar-time">{bucket.time}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="cfui-activity">
            <div className="cfui-activity-head">
              <span>Atividade Recente</span>
              <span className="cfui-live-tag">● LIVE FEED</span>
            </div>
            <div className="cfui-activity-rows">
              {cronflowPreview.recentActivity.map((row) => (
                <div key={`${row.job}-${row.when}`} className="cfui-activity-row">
                  <div className="cfui-activity-job">
                    <span className="cfui-activity-name">{row.job}</span>
                    <span className="cfui-activity-url cfui-truncate">{row.url}</span>
                  </div>
                  <span className={`cfui-status is-${row.status}`}>
                    <i aria-hidden="true" />
                    {row.status === 'success' ? 'Sucesso' : 'Falhou'}
                  </span>
                  <span className="cfui-activity-dur">{row.duration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="cfui-body">
          <div className="cfui-stream-head">
            <div className="cfui-stream-job">
              <span className={`cfui-method is-${activeJob.method.toLowerCase()}`}>
                {activeJob.method}
              </span>
              <span className="cfui-stream-title">{activeJob.name}</span>
            </div>
            <div className="cfui-stream-meta">
              <span className="cfui-stream-timer">{current.streamElapsed}</span>
              <span className={`cfui-status is-${activeJob.column}`}>
                <i aria-hidden="true" />
                {current.streamStatus}
              </span>
            </div>
          </div>

          <div className="cfui-stream-url cfui-truncate">{activeJob.url}</div>

          <div className="cfui-stream-log">
            {current.streamSteps.map((step) => (
              <div key={`${step.time}-${step.text}`} className={`cfui-stream-line is-${step.tone}`}>
                <div className="cfui-stream-line-top">
                  <span className="cfui-stream-time">[{step.time}]</span>
                  <span>{step.text}</span>
                </div>
                <div className="cfui-stream-detail">{step.detail}</div>
              </div>
            ))}
          </div>

          <div className="cfui-response-box">
            <div className="cfui-response-label">Resposta & Validação</div>
            <div className="cfui-response-code">{current.responsePreview}</div>
          </div>
        </div>
      )}

      <div className="cfui-footer">
        <div className="cfui-tabs" role="tablist" aria-label="Telas da interface do CronFlow">
          <button
            type="button"
            role="tab"
            aria-selected={screen === 'kanban'}
            className={screen === 'kanban' ? 'cfui-tab is-active' : 'cfui-tab'}
            onClick={() => setScreen('kanban')}
          >
            Kanban
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={screen === 'telemetry'}
            className={screen === 'telemetry' ? 'cfui-tab is-active' : 'cfui-tab'}
            onClick={() => setScreen('telemetry')}
          >
            Telemetria
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={screen === 'stream'}
            className={screen === 'stream' ? 'cfui-tab is-active' : 'cfui-tab'}
            onClick={() => setScreen('stream')}
          >
            Ao Vivo
          </button>
        </div>

        {screen === 'kanban' || screen === 'stream' ? (
          <div className="cfui-steps" role="group" aria-label="Etapas da demonstração do CronFlow">
            {cronflowSequence.map((step, stepIndex) => (
              <button
                key={step.label}
                type="button"
                className={index === stepIndex ? 'cfui-step is-active' : 'cfui-step'}
                onClick={() => selectStep(stepIndex)}
                aria-label={`Etapa ${stepIndex + 1}: ${step.label}`}
                aria-pressed={index === stepIndex}
              >
                {stepIndex + 1}
              </button>
            ))}
            <button
              type="button"
              className="cfui-step"
              onClick={() => setPaused((prev) => !prev)}
              aria-label={paused ? 'Retomar simulação' : 'Pausar simulação'}
            >
              {paused ? '▶' : '❚❚'}
            </button>
          </div>
        ) : (
          <div className="cfui-keys">← → alternar telas • alterne Volume / Latência / Erros</div>
        )}
      </div>
    </div>
  )
}
