import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  meteMarchaPreview,
  type MeteMarchaAchievement,
  type MeteMarchaSetEntry,
} from '../data/content'
import { EASE } from '../lib/motion'

const SCREENS = meteMarchaPreview.screens
const EXERCISES = meteMarchaPreview.exercises
const AUTO_CYCLE_MS = 6500

type FinishSubView = 'finish' | 'summary' | 'share'
type InsightState = 'idle' | 'applied' | 'dismissed'

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function formatNumberPt(value: number, decimals = 0): string {
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

function formatWeight(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace('.', ',')
}

function estimateOneRM(weight: number, reps: number): number {
  if (weight <= 0 || reps <= 0) return 0
  return reps === 1 ? weight : weight * (1 + reps / 30)
}

const MEDAL_TONES = {
  OURO: { base: '#a98f4e', light: '#cbb877', glyph: '#17191c' },
  PRATA: { base: '#8e9396', light: '#c9ccce', glyph: '#17191c' },
  BRONZE: { base: '#9a6b4f', light: '#b08a67', glyph: '#17191c' },
  BLOQUEADA: { base: '#26282c', light: '#414449', glyph: '#8f8a7d' },
} as const

function MedalGlyph({ id }: { id: string }) {
  if (id === 'ritmo') {
    return (
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <rect x="17" y="19" width="14" height="12" rx="2" />
        <path d="M21 16v4M27 16v4M17 23h14" />
      </g>
    )
  }
  if (id === 'consistencia') {
    return (
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21.5l2 2 4-4.5M19 28.5l2 2 4-4.5M28 22h3M28 29h3" />
      </g>
    )
  }
  return (
    <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
      <path d="M16 23v4M19 20.5v9M29 20.5v9M32 23v4M19 25h10" />
    </g>
  )
}

/** Medalha desenhada (bronze/prata/ouro do app), sem ícone genérico em quadrado. */
function Medal({
  achievement,
  size = 40,
}: {
  achievement: MeteMarchaAchievement
  size?: number
}) {
  const toneKey =
    achievement.state === 'desbloqueada' ? achievement.tier : 'BLOQUEADA'
  const tone = MEDAL_TONES[toneKey]
  const medalTone =
    achievement.state === 'progresso'
      ? MEDAL_TONES.BRONZE
      : tone
  return (
    <svg
      className="mmui-medal-svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M18 3l3 9h-6z" fill={medalTone.base} opacity="0.85" />
      <path d="M30 3l-3 9h6z" fill={medalTone.base} opacity="0.85" />
      <circle
        cx="24"
        cy="27"
        r="15"
        fill={medalTone.base}
        stroke={medalTone.light}
        strokeWidth="2"
        strokeDasharray={achievement.state === 'bloqueada' ? '3 3' : undefined}
        opacity={achievement.state === 'bloqueada' ? 0.75 : 1}
      />
      <circle cx="24" cy="27" r="10.5" fill="none" stroke={medalTone.light} strokeWidth="1" opacity="0.8" />
      <g color={medalTone.glyph} opacity={achievement.state === 'bloqueada' ? 0.7 : 1}>
        <MedalGlyph id={achievement.id} />
      </g>
      {achievement.state !== 'desbloqueada' ? (
        <g>
          <circle cx="34" cy="38" r="6" fill="#1e2023" stroke="#8f8a7d" strokeWidth="1" />
          <path
            d="M32 37.2c0-1.4.9-2.2 2-2.2s2 .8 2 2.2v.6h-4zM32.6 37.8h2.8v2.6h-2.8z"
            fill="#c9c4b8"
          />
        </g>
      ) : null}
    </svg>
  )
}

function achievementStateLabel(item: MeteMarchaAchievement): string {
  if (item.state === 'desbloqueada') return `${item.tier.charAt(0) + item.tier.slice(1).toLowerCase()} ✓`
  if (item.state === 'progresso') return 'Em progresso'
  return 'Bloqueada'
}

/* Gráfico de evolução (dados fictícios de content.ts): carga, 1RM estimado,
   média móvel de 3 sessões e PR. Um traço por série — sem repetir a mesma
   série em área, linha e barras. */
const CHART = (() => {
  const sessions = meteMarchaPreview.chart.sessions
  const oneRMS = sessions.map((s) => estimateOneRM(s.load, s.reps))
  const moving = sessions.map((_, i) => {
    const from = Math.max(0, i - 2)
    const slice = sessions.slice(from, i + 1)
    return slice.reduce((acc, s) => acc + s.load, 0) / slice.length
  })
  const W = 296
  const H = 132
  const PADX = 10
  const PADY = 14
  const all = [...sessions.map((s) => s.load), ...oneRMS, ...moving]
  const min = Math.min(...all) * 0.94
  const max = Math.max(...all) * 1.04
  const x = (i: number) =>
    PADX + (i * (W - PADX * 2)) / Math.max(1, sessions.length - 1)
  const y = (v: number) => H - PADY - ((v - min) / (max - min)) * (H - PADY * 2)
  const path = (values: number[]) =>
    values.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const loads = sessions.map((s) => s.load)
  const prIndex = loads.indexOf(Math.max(...loads))
  const maxOneRM = Math.max(...oneRMS)
  const volumeMax = Math.max(...meteMarchaPreview.chart.weeklyVolume.map((w) => w.volume))
  return { W, H, sessions, oneRMS, moving, loads, path, x, y, prIndex, maxOneRM, volumeMax }
})()

export function MeteMarchaPreview() {
  const reducedMotion = useReducedMotion()
  const [screenIndex, setScreenIndex] = useState(0)
  const [paused, setPaused] = useState(() => Boolean(reducedMotion))
  const [autoCycle, setAutoCycle] = useState(() => !reducedMotion)

  // Estado real da sessão de treino
  const [exerciseIndex, setExerciseIndex] = useState(0)
  const [sessionSeconds, setSessionSeconds] = useState(meteMarchaPreview.initialSessionSeconds)
  const [setsByExercise, setSetsByExercise] = useState<MeteMarchaSetEntry[][]>(() =>
    EXERCISES.map((ex) => ex.initialSets.map((s) => ({ ...s }))),
  )
  const [weights, setWeights] = useState<number[]>(() => EXERCISES.map((ex) => ex.defaultWeight))
  const [repsList, setRepsList] = useState<number[]>(() => EXERCISES.map((ex) => ex.defaultReps))

  // Cronômetro real de descanso (WorkoutRestBanner)
  const [restOpen, setRestOpen] = useState(true)
  const [restLeft, setRestLeft] = useState(meteMarchaPreview.initialRestSeconds)
  const [restTotal, setRestTotal] = useState(EXERCISES[0].restSeconds)

  // Subtelas reais
  const [finishView, setFinishView] = useState<FinishSubView>('finish')
  const [shareToast, setShareToast] = useState<string | null>(null)
  const [reportPublished, setReportPublished] = useState(false)
  const [myReaction, setMyReaction] = useState<string | null>(null)
  const [insightState, setInsightState] = useState<InsightState>('idle')

  // Controle de viewport / aba ativa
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

  // Relógio real de 1s: conta sessão e regressiva do descanso enquanto visível e não pausado
  useEffect(() => {
    if (paused || !inView || !pageVisible) return

    const tick = window.setInterval(() => {
      setSessionSeconds((s) => s + 1)
      setRestLeft((left) => (left > 0 ? left - 1 : 0))
    }, 1000)

    return () => window.clearInterval(tick)
  }, [paused, inView, pageVisible])

  // Rotação suave das abas apenas antes de o visitante interagir manualmente
  useEffect(() => {
    if (reducedMotion || paused || !autoCycle || !inView || !pageVisible) return

    const cycle = window.setInterval(() => {
      setScreenIndex((current) => (current + 1) % SCREENS.length)
    }, AUTO_CYCLE_MS)

    return () => window.clearInterval(cycle)
  }, [autoCycle, inView, pageVisible, paused, reducedMotion])

  const currentScreen = SCREENS[screenIndex]
  const currentExercise = EXERCISES[exerciseIndex]
  const currentSets = setsByExercise[exerciseIndex]
  const currentWeight = weights[exerciseIndex]
  const currentReps = repsList[exerciseIndex]
  const nextExercise = EXERCISES[(exerciseIndex + 1) % EXERCISES.length]
  const isLastExercise = exerciseIndex === EXERCISES.length - 1
  const isRestingActive = restOpen && restLeft > 0

  const stopAutoCycle = () => setAutoCycle(false)

  const selectScreen = (nextIndex: number) => {
    stopAutoCycle()
    setScreenIndex(nextIndex)
    if (nextIndex === 5) {
      setFinishView('finish')
      setShareToast(null)
    }
  }

  const togglePause = () => {
    setPaused((prev) => {
      const next = !prev
      if (next) setAutoCycle(false)
      return next
    })
  }

  const adjustWeight = (delta: number) => {
    stopAutoCycle()
    setWeights((prev) =>
      prev.map((w, idx) =>
        idx === exerciseIndex ? Math.max(0, Math.round((w + delta) * 10) / 10) : w,
      ),
    )
  }

  const adjustReps = (delta: number) => {
    stopAutoCycle()
    setRepsList((prev) =>
      prev.map((r, idx) => (idx === exerciseIndex ? Math.max(1, r + delta) : r)),
    )
  }

  const startRest = (seconds: number) => {
    setRestTotal(seconds)
    setRestLeft(seconds)
    setRestOpen(true)
    setPaused(false)
  }

  const adjustRest = (delta: number) => {
    stopAutoCycle()
    setPaused(false)
    setRestOpen(true)
    setRestLeft((prev) => {
      const next = Math.max(0, prev + delta)
      setRestTotal((total) => (next > total ? next : total))
      return next
    })
  }

  const skipRest = () => {
    stopAutoCycle()
    setRestOpen(false)
    setRestLeft(0)
  }

  const saveSet = () => {
    stopAutoCycle()
    setSetsByExercise((prev) =>
      prev.map((list, idx) => {
        if (idx !== exerciseIndex) return list
        return [
          ...list,
          {
            serie: list.length + 1,
            weight: currentWeight,
            reps: currentReps,
          },
        ]
      }),
    )
    startRest(currentExercise.restSeconds)
  }

  const removeSet = (serieNumber: number) => {
    stopAutoCycle()
    setSetsByExercise((prev) =>
      prev.map((list, idx) => {
        if (idx !== exerciseIndex) return list
        return list
          .filter((item) => item.serie !== serieNumber)
          .map((item, pos) => ({ ...item, serie: pos + 1 }))
      }),
    )
  }

  const goExercise = (delta: number) => {
    stopAutoCycle()
    setExerciseIndex((idx) => (idx + delta + EXERCISES.length) % EXERCISES.length)
  }

  const handleNextOrFinish = () => {
    stopAutoCycle()
    if (isLastExercise) {
      setFinishView('finish')
      setShareToast(null)
      setScreenIndex(5)
    } else {
      setExerciseIndex((idx) => idx + 1)
    }
  }

  const sessionStats = useMemo(() => {
    let totalSets = 0
    let totalVolume = 0
    let doneExercises = 0
    const pendingExercises: string[] = []
    const sessionRecords: { name: string; oneRM: number }[] = []

    EXERCISES.forEach((ex, idx) => {
      const sets = setsByExercise[idx]
      if (sets.length > 0) {
        doneExercises += 1
        let best = 0
        sets.forEach((s) => {
          totalSets += 1
          totalVolume += s.weight * s.reps
          const orm = estimateOneRM(s.weight, s.reps)
          if (orm > best) best = orm
        })
        if (best >= ex.previousMax1RM) {
          sessionRecords.push({ name: ex.name, oneRM: best })
        }
      } else {
        pendingExercises.push(ex.name)
      }
    })

    const diffVolume = totalVolume - meteMarchaPreview.previousSessionVolume
    const diffPercent =
      meteMarchaPreview.previousSessionVolume > 0
        ? (diffVolume / meteMarchaPreview.previousSessionVolume) * 100
        : 0

    return {
      totalSets,
      totalVolume,
      doneExercises,
      pendingExercises,
      sessionRecords,
      diffVolume,
      diffPercent,
    }
  }, [setsByExercise])

  const currentMax1RM = useMemo(() => {
    let max = currentExercise.previousMax1RM
    currentSets.forEach((s) => {
      const orm = estimateOneRM(s.weight, s.reps)
      if (orm > max) max = orm
    })
    return max
  }, [currentExercise.previousMax1RM, currentSets])

  const restStatusLabel = paused ? 'PAUSADO' : restLeft <= 0 ? 'TERMINOU' : 'DESCANSANDO'
  const restProgressPct = restTotal > 0 ? Math.min(100, Math.max(0, (restLeft / restTotal) * 100)) : 0

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLButtonElement) return

    if (event.key === ' ') {
      event.preventDefault()
      togglePause()
    } else if (/^[1-6]$/.test(event.key)) {
      event.preventDefault()
      selectScreen(Number(event.key) - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      selectScreen((screenIndex + 1) % SCREENS.length)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      selectScreen((screenIndex - 1 + SCREENS.length) % SCREENS.length)
    }
  }

  const handleTabListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const nextIndex =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? SCREENS.length - 1
          : (screenIndex + (event.key === 'ArrowRight' ? 1 : -1) + SCREENS.length) %
            SCREENS.length
    selectScreen(nextIndex)
    containerRef.current
      ?.querySelectorAll<HTMLButtonElement>('[data-mm-tab]')
      [nextIndex]?.focus()
  }

  return (
    <div className="mmui-shell">
      <div className="mmui-phone">
      <div
        ref={containerRef}
        className="mmui"
        role="region"
        aria-label={meteMarchaPreview.ariaLabel}
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {/* Barra do Android */}
        <div className="mmui-osbar" aria-hidden="true">
          <span>9:41</span>
          <span className="mmui-osicons">
            <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor">
              <rect x="0" y="6" width="2.4" height="4" rx="0.6" />
              <rect x="3.9" y="4.4" width="2.4" height="5.6" rx="0.6" />
              <rect x="7.8" y="2.6" width="2.4" height="7.4" rx="0.6" />
              <rect x="11.7" y="0.8" width="2.4" height="9.2" rx="0.6" opacity="0.45" />
            </svg>
            <svg width="13" height="10" viewBox="0 0 13 10" fill="none" stroke="currentColor">
              <path
                d="M1 3.1a8.2 8.2 0 0 1 11 0M3.4 5.6a4.8 4.8 0 0 1 6.2 0"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <circle cx="6.5" cy="8.5" r="0.9" fill="currentColor" stroke="none" />
            </svg>
            <svg width="19" height="9" viewBox="0 0 19 9" fill="none">
              <rect x="0.5" y="0.5" width="14.5" height="8" rx="2" stroke="currentColor" opacity="0.55" />
              <rect x="2" y="2" width="10" height="5" rx="1" fill="currentColor" />
              <path d="M17 3.2v2.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </span>
        </div>

        {/* AppBar fiel ao contexto do app */}
        {currentScreen.id === 'treino' ? (
          <div className="mmui-appbar">
            <span className="mmui-appbar-title">{meteMarchaPreview.workoutName}</span>
            <button
              type="button"
              className="mmui-appbar-finish"
              onClick={() => {
                stopAutoCycle()
                setFinishView('finish')
                setScreenIndex(5)
              }}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="M3 8.5l3.2 3.2L13 4.8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Finalizar
            </button>
          </div>
        ) : (
          <div className="mmui-appbar">
            <div className="mmui-wordmark">
              <span className="mmui-wordmark-mete">Mete</span>
              <span className="mmui-wordmark-marcha">Marcha</span>
            </div>
            <span className="mmui-demo-pill">
              <i aria-hidden="true" />
              Demo
            </span>
          </div>
        )}

        <div
          className="mmui-viewport"
          role="tabpanel"
          id={`mm-panel-${currentScreen.id}`}
          aria-labelledby={`mm-tab-${currentScreen.id}`}
          aria-label={currentScreen.label}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentScreen.id}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE }}
              className="mmui-stage"
            >
              {/* 1. SESSÃO REAL DE TREINO + BANNER DE DESCANSO AO VIVO */}
              {currentScreen.id === 'treino' ? (
                <div className="mmui-workout">
                  <div className="mmui-session-bar" aria-hidden="true">
                    <div
                      className="mmui-session-bar-fill"
                      style={{ width: `${((exerciseIndex + 1) / EXERCISES.length) * 100}%` }}
                    />
                  </div>

                  <div className="mmui-session-meta">
                    <span>
                      SESSÃO {formatClock(sessionSeconds)}
                      {sessionStats.totalVolume > 0
                        ? ` · ${formatNumberPt(Math.round(sessionStats.totalVolume))} KG`
                        : ''}
                    </span>
                    {!restOpen ? (
                      <button
                        type="button"
                        className="mmui-meta-timer-btn"
                        onClick={() => {
                          stopAutoCycle()
                          startRest(currentExercise.restSeconds)
                        }}
                      >
                        Iniciar descanso
                      </button>
                    ) : null}
                  </div>

                  {/* WorkoutRestBanner real (fiel ao golden workout_session_dark.png) */}
                  {restOpen ? (
                    <div className="mmui-rest-banner" aria-label="Cronômetro de descanso">
                      <div className="mmui-rest-top">
                        <span
                          className={
                            restLeft <= 0 ? 'mmui-rest-digits is-done' : 'mmui-rest-digits'
                          }
                        >
                          {formatClock(restLeft)}
                        </span>
                        <span className="mmui-rest-state">{restStatusLabel}</span>
                        <button type="button" className="mmui-rest-skip" onClick={skipRest}>
                          {restLeft <= 0 ? 'Fechar' : 'Pular'}
                        </button>
                      </div>

                      <div className="mmui-rest-progress" aria-hidden="true">
                        <div
                          className="mmui-rest-progress-fill"
                          style={{ width: `${restProgressPct}%` }}
                        />
                      </div>

                      <p className="mmui-rest-next">
                        Próximo: {nextExercise.name}
                      </p>

                      <div className="mmui-rest-adjust" role="group" aria-label="Ajustar tempo de descanso">
                        {([-30, -15, 15, 30] as const).map((delta) => (
                          <button
                            key={delta}
                            type="button"
                            className="mmui-adjust-btn"
                            onClick={() => adjustRest(delta)}
                          >
                            {delta > 0 ? `+${delta}s` : `${delta}s`}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {/* Conteúdo do exercício atual */}
                  <div className="mmui-workout-body">
                    <div className="mmui-ex-header">
                      <div className="mmui-ex-nav">
                        <button
                          type="button"
                          className="mmui-icon-btn"
                          aria-label="Exercício anterior"
                          onClick={() => goExercise(-1)}
                        >
                          ‹
                        </button>
                        <span className="mmui-ex-counter">
                          EXERCÍCIO {exerciseIndex + 1} DE {EXERCISES.length} · {currentExercise.muscle}
                        </span>
                        <button
                          type="button"
                          className="mmui-icon-btn"
                          aria-label="Próximo exercício"
                          onClick={() => goExercise(1)}
                        >
                          ›
                        </button>
                      </div>
                      <h4 className="mmui-ex-name">{currentExercise.name}</h4>
                      <div className="mmui-badges">
                        <span className="mmui-badge">{currentExercise.equipment}</span>
                        <button
                          type="button"
                          className="mmui-badge mmui-badge-btn"
                          onClick={() => {
                            stopAutoCycle()
                            startRest(currentExercise.restSeconds)
                          }}
                        >
                          Descanso {currentExercise.restSeconds}s
                        </button>
                        <span className="mmui-badge is-pr">
                          PR {formatWeight(Math.round(currentMax1RM * 10) / 10)} kg
                        </span>
                      </div>
                    </div>

                    {/* Card da série atual com steppers reais (WorkoutNumberField) */}
                    <div className="mmui-set-card">
                      <span className="mmui-cap">
                        SÉRIE {currentSets.length + 1} DE {currentExercise.targetSets}
                      </span>
                      <div className="mmui-inputs">
                        <div className="mmui-stepper">
                          <button
                            type="button"
                            className="mmui-circle-btn"
                            aria-label="Diminuir carga"
                            disabled={currentWeight <= 0}
                            onClick={() => adjustWeight(-currentExercise.weightStep)}
                          >
                            −
                          </button>
                          <div className="mmui-input-val">
                            <strong>{formatWeight(currentWeight)}</strong>
                            <span>kg</span>
                          </div>
                          <button
                            type="button"
                            className="mmui-circle-btn"
                            aria-label="Aumentar carga"
                            onClick={() => adjustWeight(currentExercise.weightStep)}
                          >
                            +
                          </button>
                        </div>

                        <div className="mmui-stepper">
                          <button
                            type="button"
                            className="mmui-circle-btn"
                            aria-label="Diminuir repetições"
                            disabled={currentReps <= 1}
                            onClick={() => adjustReps(-1)}
                          >
                            −
                          </button>
                          <div className="mmui-input-val">
                            <strong>{currentReps}</strong>
                            <span>reps</span>
                          </div>
                          <button
                            type="button"
                            className="mmui-circle-btn"
                            aria-label="Aumentar repetições"
                            onClick={() => adjustReps(1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* WorkoutSetsList real */}
                    {currentSets.length > 0 ? (
                      <div className="mmui-saved-box">
                        <span className="mmui-saved-cap">SÉRIES SALVAS</span>
                        <div className="mmui-saved-chips">
                          {currentSets.map((set) => (
                            <button
                              key={set.serie}
                              type="button"
                              className="mmui-saved-chip"
                              title="Toque para remover esta série na demonstração"
                              onClick={() => removeSet(set.serie)}
                            >
                              S{set.serie}: {formatWeight(set.weight)}kg × {set.reps}
                              <span aria-hidden="true">×</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {/* WorkoutPreviousPerformance: referência rápida logo abaixo das séries salvas */}
                    <div className="mmui-prev-box">
                        <div className="mmui-prev-head">
                          <span className="mmui-cap">ÚLTIMO TREINO</span>
                          <span className="mmui-prev-pr">
                            Max 1RM: {formatWeight(currentExercise.previousMax1RM)} kg
                          </span>
                        </div>
                        <div className="mmui-prev-chips">
                          {currentExercise.previousSets.map((s) => (
                            <span key={s.serie} className="mmui-prev-chip">
                              S{s.serie}: {formatWeight(s.weight)}kg × {s.reps}
                            </span>
                          ))}
                        </div>
                    </div>
                  </div>

                  {/* ActionBar: um único "Pular" vive no banner de descanso. */}
                  <div className="mmui-actionbar">
                    <button
                      type="button"
                      className={isLastExercise ? 'mmui-btn-secondary' : 'mmui-btn-primary'}
                      disabled={isRestingActive}
                      title={
                        isRestingActive
                          ? 'Toque em Pular no descanso para liberar nova série'
                          : 'Salvar série atual e iniciar descanso'
                      }
                      onClick={saveSet}
                    >
                      Salvar Série
                    </button>
                    <button
                      type="button"
                      className={isLastExercise ? 'mmui-btn-primary' : 'mmui-btn-secondary'}
                      onClick={handleNextOrFinish}
                    >
                      {isLastExercise ? 'Finalizar' : 'Próximo'}
                    </button>
                  </div>
                </div>
              ) : null}

              {/* 2. TELA REAL DE TREINO CONCLUÍDO / RESUMO / COMPARTILHAR */}
              {currentScreen.id === 'concluido' ? (
                <div className="mmui-sheet-wrap">
                  {finishView === 'finish' ? (
                    <div className="mmui-sheet">
                      <span className="mmui-sheet-handle" aria-hidden="true" />
                      <div className="mmui-finish-card">
                        <span className="mmui-trophy" aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                            <path d="M18 4h-2V3H8v1H6a1 1 0 0 0-1 1v2a4 4 0 0 0 3.3 3.94A4.99 4.99 0 0 0 11 13.9V17H8v2h8v-2h-3v-3.1a4.99 4.99 0 0 0 2.7-2.96A4 4 0 0 0 19 7V5a1 1 0 0 0-1-1ZM7 7V6h1v2.83A2 2 0 0 1 7 7Zm10 0a2 2 0 0 1-1 1.83V6h1v1Z" />
                          </svg>
                        </span>
                        <h4 className="mmui-finish-title">Treino concluído</h4>
                        <p className="mmui-finish-sub">
                          {sessionStats.diffVolume >= 0
                            ? 'Volume acima da sessão anterior.'
                            : 'Mais um treino registrado.'}
                        </p>

                        <div className="mmui-tiles">
                          <div className="mmui-tile">
                            <span className="mmui-cap">DURAÇÃO</span>
                            <span className="mmui-tile-val">{formatClock(sessionSeconds)}</span>
                          </div>
                          <div className="mmui-tile">
                            <span className="mmui-cap">EXERCÍCIOS</span>
                            <span className="mmui-tile-val">{sessionStats.doneExercises}</span>
                          </div>
                          <div className="mmui-tile">
                            <span className="mmui-cap">SÉRIES</span>
                            <span className="mmui-tile-val">{sessionStats.totalSets}</span>
                          </div>
                          <div className="mmui-tile">
                            <span className="mmui-cap">VOLUME</span>
                            <span className="mmui-tile-val">
                              {formatNumberPt(Math.round(sessionStats.totalVolume))} kg
                            </span>
                            <span className="mmui-tile-delta">
                              {sessionStats.diffVolume >= 0 ? '+' : ''}
                              {formatNumberPt(Math.round(sessionStats.diffVolume))} kg (
                              {sessionStats.diffPercent >= 0 ? '+' : ''}
                              {formatNumberPt(sessionStats.diffPercent, 1)}%) vs. anterior
                            </span>
                          </div>
                        </div>

                        <div className="mmui-unlock-strip">
                          <Medal achievement={meteMarchaPreview.achievements[0]} size={34} />
                          <div className="mmui-unlock-text">
                            <strong>Nova conquista · Ouro</strong>
                            <span>
                              {meteMarchaPreview.achievements[0].title} ·{' '}
                              {meteMarchaPreview.achievementsSummary.unlocked} de{' '}
                              {meteMarchaPreview.achievementsSummary.total} desbloqueadas
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="mmui-btn-primary mmui-btn-full"
                        onClick={() => {
                          stopAutoCycle()
                          setReportPublished(true)
                          setScreenIndex(4)
                        }}
                      >
                        Publicar relatório no squad
                      </button>

                      <div className="mmui-finish-grid">
                        <button
                          type="button"
                          className="mmui-btn-secondary"
                          onClick={() => {
                            stopAutoCycle()
                            setShareToast(null)
                            setFinishView('share')
                          }}
                        >
                          Compartilhar
                        </button>
                        <button
                          type="button"
                          className="mmui-btn-secondary"
                          onClick={() => {
                            stopAutoCycle()
                            setFinishView('summary')
                          }}
                        >
                          Resumo do treino
                        </button>
                        <button
                          type="button"
                          className="mmui-btn-secondary"
                          onClick={() => selectScreen(1)}
                        >
                          Conquista de ouro
                        </button>
                        <button
                          type="button"
                          className="mmui-btn-secondary"
                          onClick={() => selectScreen(0)}
                        >
                          Voltar ao treino
                        </button>
                      </div>
                    </div>
                  ) : null}

                  {finishView === 'summary' ? (
                    <div className="mmui-sheet">
                      <span className="mmui-sheet-handle" aria-hidden="true" />
                      <h4 className="mmui-sheet-title">Resumo do treino</h4>

                      <dl className="mmui-summary-list">
                        <div>
                          <dt>Duração</dt>
                          <dd>{formatClock(sessionSeconds)}</dd>
                        </div>
                        <div>
                          <dt>Exercícios</dt>
                          <dd>{sessionStats.doneExercises}</dd>
                        </div>
                        <div>
                          <dt>Séries</dt>
                          <dd>{sessionStats.totalSets}</dd>
                        </div>
                        <div>
                          <dt>Volume total</dt>
                          <dd>{formatNumberPt(Math.round(sessionStats.totalVolume))} kg</dd>
                        </div>
                        <div>
                          <dt>Variação vs. anterior</dt>
                          <dd className="is-muted">
                            {sessionStats.diffVolume >= 0 ? '+' : ''}
                            {formatNumberPt(Math.round(sessionStats.diffVolume))} kg (
                            {sessionStats.diffPercent >= 0 ? '+' : ''}
                            {formatNumberPt(sessionStats.diffPercent, 1)}%)
                          </dd>
                        </div>
                      </dl>

                      {sessionStats.sessionRecords.length > 0 ? (
                        <div className="mmui-summary-block">
                          <span className="mmui-cap">RECORDES NESTA SESSÃO (1RM)</span>
                          <dl className="mmui-summary-list">
                            {sessionStats.sessionRecords.map((rec) => (
                              <div key={rec.name}>
                                <dt>{rec.name}</dt>
                                <dd>{formatNumberPt(rec.oneRM, 1)} kg</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      ) : null}

                      {sessionStats.pendingExercises.length > 0 ? (
                        <div className="mmui-summary-block">
                          <span className="mmui-cap">PENDENTES</span>
                          <div className="mmui-pending-item">
                            {sessionStats.pendingExercises.join(' · ')}
                          </div>
                        </div>
                      ) : null}

                      <button
                        type="button"
                        className="mmui-btn-secondary mmui-btn-full"
                        onClick={() => setFinishView('finish')}
                      >
                        Fechar
                      </button>
                    </div>
                  ) : null}

                  {finishView === 'share' ? (
                    <div className="mmui-sheet">
                      <span className="mmui-sheet-handle" aria-hidden="true" />
                      <h4 className="mmui-sheet-title">Compartilhar</h4>
                      <p className="mmui-finish-sub">Escolha o formato:</p>

                      <button
                        type="button"
                        className="mmui-share-opt"
                        onClick={() => setShareToast('Card PNG gerado localmente na demonstração.')}
                      >
                        <div>
                          <strong>Imagem (card)</strong>
                          <span>Para stories e mensagens</span>
                        </div>
                        <span aria-hidden="true">›</span>
                      </button>

                      <button
                        type="button"
                        className="mmui-share-opt"
                        onClick={() => setShareToast('Resumo em texto pronto para colar.')}
                      >
                        <div>
                          <strong>Texto</strong>
                          <span>Resumo para mensagens</span>
                        </div>
                        <span aria-hidden="true">›</span>
                      </button>

                      {shareToast ? <p className="mmui-share-feedback">{shareToast}</p> : null}

                      <button
                        type="button"
                        className="mmui-btn-tertiary mmui-btn-full"
                        onClick={() => setFinishView('finish')}
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : null}
                </div>
              ) : null}

              {/* 3. CONQUISTA DE OURO (medalhas desenhadas, números únicos) */}
              {currentScreen.id === 'conquista' ? (
                <div className="mmui-scroll-panel">
                  <div className="mmui-hero-ach">
                    <span className="mmui-cap mmui-cap-gold">CONQUISTA DESBLOQUEADA · EXEMPLO</span>
                    <div className="mmui-hero-medal">
                      <Medal achievement={meteMarchaPreview.achievements[0]} size={68} />
                    </div>
                    <div className="mmui-hero-text">
                      <h4 className="mmui-hero-title">
                        {meteMarchaPreview.achievements[0].title}{' '}
                        <span className="mmui-tier-chip is-ouro">◆ Ouro</span>
                      </h4>
                      <p className="mmui-hero-desc">1RM estimado no supino</p>
                      <div className="mmui-hero-bar" aria-hidden="true">
                        <div
                          className="mmui-hero-bar-fill"
                          style={{
                            width: `${
                              (meteMarchaPreview.achievementsSummary.unlocked /
                                meteMarchaPreview.achievementsSummary.total) *
                              100
                            }%`,
                          }}
                        />
                      </div>
                      <p className="mmui-hero-count">
                        {meteMarchaPreview.achievementsSummary.unlockedBefore} →{' '}
                        {meteMarchaPreview.achievementsSummary.unlocked} de{' '}
                        {meteMarchaPreview.achievementsSummary.total} conquistas
                      </p>
                      <p className="mmui-hero-meta">Bronze 60 · Prata 100 · Ouro 140</p>
                    </div>
                  </div>

                  <div className="mmui-ach-list">
                    {meteMarchaPreview.achievements.slice(1).map((item) => (
                      <div key={item.id} className="mmui-ach-card">
                        <Medal achievement={item} size={36} />
                        <div className="mmui-ach-content">
                          <div className="mmui-ach-head">
                            <strong>{item.title}</strong>
                            <span
                              className={`mmui-tier-chip ${
                                item.state === 'desbloqueada'
                                  ? `is-${item.tier.toLowerCase()}`
                                  : item.state === 'progresso'
                                    ? 'is-progresso'
                                    : 'is-bloqueada'
                              }`}
                            >
                              {item.state === 'desbloqueada' ? (
                              <span className="mmui-visually-hidden">desbloqueada · </span>
                            ) : null}
                            {achievementStateLabel(item)}
                            </span>
                          </div>
                          <p className="mmui-ach-desc">{item.description}</p>
                          <div className="mmui-ach-bar" aria-hidden="true">
                            <div
                              className={
                                item.state === 'bloqueada'
                                  ? 'mmui-ach-bar-fill is-locked'
                                  : 'mmui-ach-bar-fill'
                              }
                              style={{ width: `${item.percent}%` }}
                            />
                          </div>
                          <div className="mmui-ach-meta">
                            <span>{item.progressLabel}</span>
                            <span>{item.nextLabel}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="mmui-panel-note">
                    13 no total · força, consistência e cárdio
                  </p>
                </div>
              ) : null}

              {/* 4. GRÁFICO DE EVOLUÇÃO POR EXERCÍCIO */}
              {currentScreen.id === 'grafico' ? (
                <div className="mmui-scroll-panel">
                  <div className="mmui-panel-head">
                    <span className="mmui-cap">EVOLUÇÃO · EXEMPLO</span>
                    <h4 className="mmui-panel-title">{meteMarchaPreview.chart.exercise}</h4>
                  </div>

                  <div className="mmui-chart-kpis">
                    <div>
                      <span className="mmui-cap">CARGA MÁX</span>
                      <strong>{formatWeight(CHART.loads[CHART.prIndex])} kg · PR</strong>
                    </div>
                    <div>
                      <span className="mmui-cap">1RM EST.</span>
                      <strong>{formatNumberPt(CHART.maxOneRM, 1)} kg máx.</strong>
                    </div>
                    <div>
                      <span className="mmui-cap">SESSÕES</span>
                      <strong>{CHART.sessions.length}</strong>
                    </div>
                  </div>

                  <div className="mmui-chart-box">
                    <svg
                      className="mmui-chart-svg"
                      viewBox={`0 0 ${CHART.W} ${CHART.H}`}
                      role="img"
                      aria-label={`Gráfico fictício de evolução: a carga sobe de ${formatWeight(CHART.loads[0])} kg para ${formatWeight(CHART.loads[CHART.prIndex])} kg em ${CHART.sessions.length} sessões, com PR na última`}
                    >
                      <line x1="0" x2={CHART.W} y1={CHART.H * 0.25} y2={CHART.H * 0.25} className="mmui-chart-grid" />
                      <line x1="0" x2={CHART.W} y1={CHART.H * 0.5} y2={CHART.H * 0.5} className="mmui-chart-grid" />
                      <line x1="0" x2={CHART.W} y1={CHART.H * 0.75} y2={CHART.H * 0.75} className="mmui-chart-grid" />
                      <path d={CHART.path(CHART.moving)} className="mmui-chart-line is-media" />
                      <path d={CHART.path(CHART.oneRMS)} className="mmui-chart-line is-onerm" />
                      <path d={CHART.path(CHART.loads)} className="mmui-chart-line is-load" />
                      {CHART.loads.map((v, i) => (
                        <circle
                          key={CHART.sessions[i].label}
                          cx={CHART.x(i)}
                          cy={CHART.y(v)}
                          r="2.6"
                          className="mmui-chart-dot"
                        />
                      ))}
                      <path
                        d={`M${CHART.x(CHART.prIndex)},${CHART.y(CHART.loads[CHART.prIndex]) - 9} L${CHART.x(CHART.prIndex) + 6},${CHART.y(CHART.loads[CHART.prIndex]) - 3} L${CHART.x(CHART.prIndex)},${CHART.y(CHART.loads[CHART.prIndex]) + 3} L${CHART.x(CHART.prIndex) - 6},${CHART.y(CHART.loads[CHART.prIndex]) - 3} Z`}
                        className="mmui-chart-pr"
                      />
                      <text
                        x={CHART.x(CHART.prIndex) - 4}
                        y={CHART.y(CHART.loads[CHART.prIndex]) - 13}
                        className="mmui-chart-pr-label"
                        textAnchor="end"
                      >
                        PR
                      </text>
                    </svg>
                    <div className="mmui-chart-legend">
                      <span>
                        <i className="lg-sw is-load" aria-hidden="true" />
                        Carga máx.
                      </span>
                      <span>
                        <i className="lg-sw is-onerm" aria-hidden="true" />
                        Est. 1RM
                      </span>
                      <span>
                        <i className="lg-sw is-media" aria-hidden="true" />
                        Média móvel · 3 sessões
                      </span>
                    </div>
                    <p className="mmui-chart-range">
                      {formatWeight(CHART.loads[0])} kg → {formatWeight(CHART.loads[CHART.prIndex])}{' '}
                      kg de carga máxima
                    </p>
                  </div>

                  <div className="mmui-volume-box">
                    <div className="mmui-volume-head">
                      <span className="mmui-cap">VOLUME NA SEMANA</span>
                      <span>
                        {formatNumberPt(meteMarchaPreview.chart.weeklyVolume[0].volume)} →{' '}
                        {formatNumberPt(
                          meteMarchaPreview.chart.weeklyVolume[
                            meteMarchaPreview.chart.weeklyVolume.length - 1
                          ].volume,
                        )}{' '}
                        kg
                      </span>
                    </div>
                    <div className="mmui-volume-bars" aria-hidden="true">
                      {meteMarchaPreview.chart.weeklyVolume.map((week, i, list) => (
                        <div key={week.label} className="mmui-volume-col">
                          <span
                            className={
                              i === list.length - 1
                                ? 'mmui-volume-bar is-last'
                                : 'mmui-volume-bar'
                            }
                            style={{
                              height: `${Math.round((week.volume / CHART.volumeMax) * 100)}%`,
                            }}
                          />
                          <span className="mmui-volume-lab">{week.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="mmui-panel-note">
                    Exemplo fictício · 1RM estimado pelas repetições da melhor série de cada sessão.
                  </p>
                </div>
              ) : null}

              {/* 5. INSIGHT DE IA A PARTIR DO HISTÓRICO */}
              {currentScreen.id === 'ia' ? (
                <div className="mmui-scroll-panel">
                  <div className="mmui-panel-head">
                    <span className="mmui-cap">PROGRESSO · EXEMPLO</span>
                    <h4 className="mmui-panel-title">{meteMarchaPreview.insight.title}</h4>
                  </div>

                  <div className="mmui-ia-card">
                    <div className="mmui-ia-top">
                      <span className="mmui-ia-tag">
                        <svg
                          viewBox="0 0 16 16"
                          width="13"
                          height="13"
                          fill="none"
                          stroke="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            d="M8 1.5a4.5 4.5 0 0 0-2.6 8.1c.4.3.6.7.6 1.2V12h4v-1.2c0-.5.2-.9.6-1.2A4.5 4.5 0 0 0 8 1.5ZM6 13.5h4M6.8 15h2.4"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        IA · EXEMPLO
                      </span>
                      <span className="mmui-ia-exercise">{meteMarchaPreview.insight.exercise}</span>
                    </div>

                    {insightState === 'dismissed' ? (
                      <p className="mmui-ia-dismissed">{meteMarchaPreview.insight.dismissedLabel}</p>
                    ) : (
                      <>
                        <p className="mmui-ia-body">{meteMarchaPreview.insight.body}</p>
                        <div className="mmui-ia-evidence" aria-label="Últimas séries deste exercício">
                          {meteMarchaPreview.insight.evidence.map((entry) => (
                            <span key={entry} className="mmui-ia-chip">
                              {entry}
                            </span>
                          ))}
                        </div>
                        <p className="mmui-ia-source">{meteMarchaPreview.insight.source}</p>
                      </>
                    )}
                  </div>

                  <p className="mmui-ia-disclaimer">{meteMarchaPreview.insight.disclaimer}</p>

                  {insightState === 'dismissed' ? (
                    <button
                      type="button"
                      className="mmui-btn-secondary mmui-btn-full"
                      onClick={() => {
                        stopAutoCycle()
                        setInsightState('idle')
                      }}
                    >
                      Ver o insight de novo
                    </button>
                  ) : (
                    <div className="mmui-ia-actions">
                      <button
                        type="button"
                        className="mmui-btn-primary"
                        aria-pressed={insightState === 'applied'}
                        onClick={() => {
                          stopAutoCycle()
                          setInsightState('applied')
                        }}
                      >
                        {insightState === 'applied'
                          ? `✓ ${meteMarchaPreview.insight.appliedLabel}`
                          : meteMarchaPreview.insight.applyLabel}
                      </button>
                      <button
                        type="button"
                        className="mmui-btn-tertiary"
                        onClick={() => {
                          stopAutoCycle()
                          setInsightState('dismissed')
                        }}
                      >
                        {meteMarchaPreview.insight.dismissLabel}
                      </button>
                    </div>
                  )}

                  <div className="mmui-ia-card is-secondary">
                    <div className="mmui-ia-top">
                      <span className="mmui-ia-tag">{meteMarchaPreview.insight.fatigue.tag}</span>
                    </div>
                    <p className="mmui-ia-body">{meteMarchaPreview.insight.fatigue.body}</p>
                    <div className="mmui-ia-evidence">
                      {meteMarchaPreview.insight.fatigue.chips.map((entry) => (
                        <span key={entry} className="mmui-ia-chip">
                          {entry}
                        </span>
                      ))}
                    </div>
                    <p className="mmui-ia-source">{meteMarchaPreview.insight.fatigue.source}</p>
                  </div>
                </div>
              ) : null}

              {/* 6. SQUAD: FEED 24H, SEMANA E VITRINE PRO OPT-IN */}
              {currentScreen.id === 'squad' ? (
                <div className="mmui-scroll-panel">
                  <div className="mmui-panel-head">
                    <span className="mmui-cap">SQUAD · EXEMPLO</span>
                    <h4 className="mmui-panel-title">{meteMarchaPreview.squad.name}</h4>
                  </div>

                  {reportPublished ? (
                    <p className="mmui-published-note">{meteMarchaPreview.squad.publishedNote}</p>
                  ) : null}

                  <div className="mmui-card">
                    <div className="mmui-post-top">
                      <span className="mmui-avatar is-pro" aria-hidden="true">
                        {meteMarchaPreview.squad.feedPost.initials}
                        <i className="mmui-avatar-pro">PRO</i>
                      </span>
                      <div className="mmui-post-who">
                        <strong>{meteMarchaPreview.squad.feedPost.author}</strong>
                        <span>{meteMarchaPreview.squad.feedPost.when} · some em 24h</span>
                      </div>
                      <span className="mmui-pro-chip">◆ Pro</span>
                    </div>
                    <p className="mmui-post-caption">{meteMarchaPreview.squad.feedPost.caption}</p>
                    <p className="mmui-post-meta">{meteMarchaPreview.squad.feedPost.meta}</p>
                    <div className="mmui-reactions" aria-label="Reações ao post">
                      {meteMarchaPreview.squad.reactions.map((reaction) => {
                        const active = myReaction === reaction.id
                        return (
                          <button
                            key={reaction.id}
                            type="button"
                            className={active ? 'mmui-react-chip is-active' : 'mmui-react-chip'}
                            aria-pressed={active}
                            aria-label={`Reagir: ${reaction.label} (${reaction.count + (active ? 1 : 0)})`}
                            onClick={() => {
                              stopAutoCycle()
                              setMyReaction(active ? null : reaction.id)
                            }}
                          >
                            {reaction.label} · {reaction.count + (active ? 1 : 0)}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="mmui-card">
                    <div className="mmui-card-head">
                      <span className="mmui-cap">SEMANA DO SQUAD</span>
                      <span className="mmui-card-note">na semana</span>
                    </div>
                    <div className="mmui-podium">
                      {meteMarchaPreview.squad.podium.map((member, i) => (
                        <div
                          key={member.name}
                          className={member.you ? 'mmui-podium-col is-you' : 'mmui-podium-col'}
                        >
                          <span
                            className={member.pro ? 'mmui-avatar is-pro' : 'mmui-avatar'}
                            aria-hidden="true"
                          >
                            {member.initials}
                            {member.pro ? <i className="mmui-avatar-pro">PRO</i> : null}
                          </span>
                          <strong>{member.name}</strong>
                          <span className="mmui-podium-sessions">
                            {member.sessions} {member.sessions === 1 ? 'sessão' : 'sessões'}
                          </span>
                          <span
                            className="mmui-podium-bar"
                            style={{ height: `${[36, 26, 20][i]}px` }}
                            aria-hidden="true"
                          >
                            <i>{i + 1}º</i>
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="mmui-card-footnote mmui-podium-note">
                      Demonstração · dados fictícios
                    </p>
                  </div>

                  <div className="mmui-card is-pro-showcase">
                    <div className="mmui-post-top">
                      <span className="mmui-avatar is-pro" aria-hidden="true">
                        {meteMarchaPreview.squad.showcase.initials}
                        <i className="mmui-avatar-pro">PRO</i>
                      </span>
                      <div className="mmui-post-who">
                        <strong>{meteMarchaPreview.squad.showcase.name}</strong>
                        <span>vitrine opt-in · Pro</span>
                      </div>
                      <span className="mmui-pro-chip">◆ Pro</span>
                    </div>
                    <p className="mmui-showcase-stats">
                      <span>
                        <b>{meteMarchaPreview.squad.showcase.achievements}</b> conquistas
                      </span>
                      <span>
                        <b>{meteMarchaPreview.squad.showcase.streak}</b> de sequência
                      </span>
                    </p>
                    <div className="mmui-showcase-highlight">
                      <Medal achievement={meteMarchaPreview.achievements[0]} size={28} />
                      <div>
                        <strong>{meteMarchaPreview.squad.showcase.highlightTitle}</strong>
                        <span>{meteMarchaPreview.squad.showcase.highlightTier} · exemplo</span>
                      </div>
                    </div>
                    <p className="mmui-card-footnote">{meteMarchaPreview.squad.showcase.note}</p>
                  </div>
                </div>
              ) : null}

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Barra de status + rodapé com abas */}
        <div className="mmui-statusbar">
          <span className={`mmui-status-label is-${currentScreen.statusTone}`}>
            <i aria-hidden="true" />
            {currentScreen.id === 'treino' && isRestingActive
              ? `Descanso ${formatClock(restLeft)}`
              : currentScreen.status}
          </span>
          <span className="mmui-note">{meteMarchaPreview.demoNote}</span>
        </div>

        <div className="mmui-footer">
          <div
            className="mmui-tabs"
            role="tablist"
            aria-label="Cenas da demonstração do Mete Marcha"
            onKeyDown={handleTabListKeyDown}
          >
            {SCREENS.map((screen, idx) => (
              <button
                key={screen.id}
                type="button"
                role="tab"
                id={`mm-tab-${screen.id}`}
                data-mm-tab
                aria-selected={screenIndex === idx}
                aria-controls={`mm-panel-${screen.id}`}
                tabIndex={screenIndex === idx ? 0 : -1}
                className={screenIndex === idx ? 'mmui-tab is-active' : 'mmui-tab'}
                onClick={() => selectScreen(idx)}
              >
                {screen.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      </div>

      {/* Legenda do benefício da cena + pausa explícita (fora da moldura) */}
      <div className="mmui-caption-bar">
        <p className="mmui-caption" aria-live="polite">
          <strong>{currentScreen.label}.</strong> {currentScreen.caption}
        </p>
        <button
          type="button"
          className="mmui-pause-btn"
          onClick={togglePause}
          aria-pressed={paused}
          aria-label={paused ? 'Retomar simulação' : 'Pausar simulação'}
        >
          <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
          {paused ? 'Retomar' : 'Pausar'}
        </button>
      </div>
    </div>
  )
}
