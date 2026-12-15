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
const AUTO_CYCLE_MS = 7500

type FinishSubView = 'finish' | 'summary' | 'share'
type AchievementFilter = 'Todas' | 'Desbloqueadas' | 'Força' | 'Consistência'
type SquadSubView = 'vitrine' | 'feed'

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

function AchievementIcon({
  icon,
  locked,
}: {
  icon: MeteMarchaAchievement['icon']
  locked: boolean
}) {
  return (
    <span className={locked ? 'mmui-ach-icon is-locked' : 'mmui-ach-icon'} aria-hidden="true">
      {icon === 'barbell' ? (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor">
          <path d="M3 8v4M5.5 6.5v7M14.5 6.5v7M17 8v4M5.5 10h9" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      ) : null}
      {icon === 'calendar' ? (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor">
          <rect x="3.5" y="4.5" width="13" height="12" rx="2" strokeWidth="1.6" />
          <path d="M7 2.8v3M13 2.8v3M3.5 8.5h13" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ) : null}
      {icon === 'checklist' ? (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor">
          <path d="M4 6.5l1.5 1.5L8 5.5M4 13.5l1.5 1.5L8 12.5M10.5 7h5.5M10.5 14h5.5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
    </span>
  )
}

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
  const [achFilter, setAchFilter] = useState<AchievementFilter>('Todas')
  const [squadView, setSquadView] = useState<SquadSubView>('vitrine')
  const [reportPublished, setReportPublished] = useState(false)
  const [aplausos, setAplausos] = useState(3)
  const [aplaudiu, setAplaudiu] = useState(false)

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
    if (nextIndex === 1) {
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
      setScreenIndex(1)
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

  const filteredAchievements = useMemo(() => {
    if (achFilter === 'Todas') return meteMarchaPreview.achievements
    if (achFilter === 'Desbloqueadas') {
      return meteMarchaPreview.achievements.filter((a) => a.tier !== 'BLOQUEADA')
    }
    return meteMarchaPreview.achievements.filter((a) => a.category === achFilter)
  }, [achFilter])

  const restStatusLabel = paused ? 'PAUSADO' : restLeft <= 0 ? 'TERMINOU' : 'DESCANSANDO'
  const restProgressPct = restTotal > 0 ? Math.min(100, Math.max(0, (restLeft / restTotal) * 100)) : 0

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLButtonElement) return

    if (event.key === ' ') {
      event.preventDefault()
      togglePause()
    } else if (/^[1-4]$/.test(event.key)) {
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

  return (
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
                setScreenIndex(1)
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

        <div className="mmui-viewport">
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

                    {/* WorkoutPreviousPerformance quando o banner de descanso está fechado */}
                    {!restOpen ? (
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
                    ) : null}
                  </div>

                  {/* WorkoutActionBar real (fiel ao golden workout_session_dark.png) */}
                  <div className="mmui-actionbar">
                    <button
                      type="button"
                      className="mmui-btn-tertiary"
                      onClick={() => goExercise(1)}
                    >
                      Pular
                    </button>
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
                        <p className="mmui-finish-sub">Mais um treino registrado.</p>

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
                              {formatNumberPt(sessionStats.diffPercent, 1)}%)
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
                          setSquadView('feed')
                          setScreenIndex(3)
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
                          onClick={() => selectScreen(2)}
                        >
                          Conquistas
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

              {/* 3. CONQUISTAS (fiel ao golden achievements_page_dark.png) */}
              {currentScreen.id === 'conquistas' ? (
                <div className="mmui-scroll-panel">
                  <div className="mmui-progress-card">
                    <span className="mmui-cap">SEU PROGRESSO</span>
                    <div className="mmui-progress-big">
                      <strong>{meteMarchaPreview.achievementsSummary.unlocked}</strong>
                      <span>
                        de {meteMarchaPreview.achievementsSummary.total} conquistas desbloqueadas
                      </span>
                    </div>
                    <div className="mmui-rest-progress" aria-hidden="true">
                      <div
                        className="mmui-rest-progress-fill"
                        style={{
                          width: `${
                            (meteMarchaPreview.achievementsSummary.unlocked /
                              meteMarchaPreview.achievementsSummary.total) *
                            100
                          }%`,
                        }}
                      />
                    </div>
                    <div className="mmui-progress-stats">
                      <div>
                        <span className="mmui-cap">SEQUÊNCIA</span>
                        <strong>{meteMarchaPreview.achievementsSummary.streak}</strong>
                      </div>
                      <div>
                        <span className="mmui-cap">MELHOR</span>
                        <strong>{meteMarchaPreview.achievementsSummary.bestStreak}</strong>
                      </div>
                      <div>
                        <span className="mmui-cap">DIAS</span>
                        <strong>{meteMarchaPreview.achievementsSummary.days}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="mmui-filter-row" role="tablist" aria-label="Filtrar conquistas">
                    {(['Todas', 'Desbloqueadas', 'Força', 'Consistência'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={achFilter === tab}
                        className={achFilter === tab ? 'mmui-filter is-active' : 'mmui-filter'}
                        onClick={() => {
                          stopAutoCycle()
                          setAchFilter(tab)
                        }}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div className="mmui-ach-list">
                    {filteredAchievements.map((item) => {
                      const locked = item.tier === 'BLOQUEADA'
                      return (
                        <div key={item.id} className="mmui-ach-card">
                          <AchievementIcon icon={item.icon} locked={locked} />
                          <div className="mmui-ach-content">
                            <div className="mmui-ach-head">
                              <strong>{item.title}</strong>
                              <span
                                className={
                                  locked ? 'mmui-tier is-locked' : 'mmui-tier is-unlocked'
                                }
                              >
                                {locked ? item.tier : `◆ ${item.tier}`}
                              </span>
                            </div>
                            <p className="mmui-ach-desc">{item.description}</p>
                            <div className="mmui-ach-bar" aria-hidden="true">
                              <div
                                className={
                                  locked ? 'mmui-ach-bar-fill is-locked' : 'mmui-ach-bar-fill'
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
                      )
                    })}
                  </div>
                </div>
              ) : null}

              {/* 4. SQUAD — VITRINE OPT-IN & FEED 24H (fiel ao golden squad_member_showcase_dark.png) */}
              {currentScreen.id === 'squad' ? (
                <div className="mmui-scroll-panel">
                  <div className="mmui-squad-head">
                    <div>
                      <span className="mmui-cap">
                        {squadView === 'vitrine' ? 'VITRINE NO SQUAD' : meteMarchaPreview.squad.name}
                      </span>
                      <h4 className="mmui-squad-title">
                        {squadView === 'vitrine'
                          ? meteMarchaPreview.squad.memberName
                          : meteMarchaPreview.squad.retentionNote}
                      </h4>
                    </div>
                    <div className="mmui-seg">
                      <button
                        type="button"
                        className={squadView === 'vitrine' ? 'mmui-seg-btn is-active' : 'mmui-seg-btn'}
                        onClick={() => {
                          stopAutoCycle()
                          setSquadView('vitrine')
                        }}
                      >
                        Vitrine
                      </button>
                      <button
                        type="button"
                        className={squadView === 'feed' ? 'mmui-seg-btn is-active' : 'mmui-seg-btn'}
                        onClick={() => {
                          stopAutoCycle()
                          setSquadView('feed')
                        }}
                      >
                        Feed 24h
                      </button>
                    </div>
                  </div>

                  {squadView === 'vitrine' ? (
                    <>
                      <div className="mmui-progress-stats mmui-stat-box">
                        <div>
                          <span className="mmui-cap">CONQUISTAS</span>
                          <strong>{meteMarchaPreview.squad.memberBadge}</strong>
                        </div>
                        <div>
                          <span className="mmui-cap">SEQUÊNCIA</span>
                          <strong>{meteMarchaPreview.squad.memberStreak}</strong>
                        </div>
                        <div>
                          <span className="mmui-cap">MELHOR</span>
                          <strong>{meteMarchaPreview.squad.memberBest}</strong>
                        </div>
                      </div>

                      <div className="mmui-compare-card">
                        <div className="mmui-compare-top">
                          <span className="mmui-cap">COMPARAÇÃO POR CATEGORIA</span>
                          <span className="mmui-compare-legend">
                            <i className="is-you" aria-hidden="true" /> Você
                            <i className="is-member" aria-hidden="true" /> Lucas
                          </span>
                        </div>
                        <p className="mmui-compare-note">
                          Resumo lado a lado com o seu histórico local.
                        </p>
                        {meteMarchaPreview.squad.categories.map((cat) => (
                          <div key={cat.label} className="mmui-compare-row">
                            <div className="mmui-compare-head">
                              <strong>{cat.label}</strong>
                              <span>
                                Você {cat.you} · Lucas {cat.member}
                              </span>
                            </div>
                            <div className="mmui-compare-bars" aria-hidden="true">
                              <div className="mmui-compare-track">
                                <div
                                  className="mmui-compare-fill is-you"
                                  style={{ width: `${(cat.you / cat.max) * 100}%` }}
                                />
                              </div>
                              <div className="mmui-compare-track">
                                <div
                                  className="mmui-compare-fill is-member"
                                  style={{ width: `${(cat.member / cat.max) * 100}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mmui-ach-card">
                        <AchievementIcon icon="barbell" locked={false} />
                        <div className="mmui-ach-content">
                          <div className="mmui-ach-head">
                            <strong>{meteMarchaPreview.squad.memberHighlight.title}</strong>
                            <span className="mmui-tier is-unlocked">
                              ◆ {meteMarchaPreview.squad.memberHighlight.tier}
                            </span>
                          </div>
                          <p className="mmui-ach-desc">
                            DESBLOQUEADA EM {meteMarchaPreview.squad.memberHighlight.monthYear}
                          </p>
                          <span className="mmui-shared-tag">◆ VOCÊ TAMBÉM TEM</span>
                        </div>
                      </div>

                      <div className="mmui-ach-card">
                        <AchievementIcon icon="checklist" locked={false} />
                        <div className="mmui-ach-content">
                          <div className="mmui-ach-head">
                            <strong>{meteMarchaPreview.squad.memberSecond.title}</strong>
                            <span className="mmui-tier is-unlocked">
                              ◆ {meteMarchaPreview.squad.memberSecond.tier}
                            </span>
                          </div>
                          <p className="mmui-ach-desc">
                            DESBLOQUEADA EM {meteMarchaPreview.squad.memberSecond.monthYear}
                          </p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="mmui-story-card">
                      <div className="mmui-story-top">
                        <span className="mmui-cap">
                          {reportPublished ? 'VOCÊ · AGORA' : 'EXEMPLO · HÁ 18 MIN'}
                        </span>
                        <span className="mmui-pill-green">Visível por 24h</span>
                      </div>
                      <p className="mmui-story-title">{meteMarchaPreview.workoutName}</p>
                      <p className="mmui-story-caption">
                        {meteMarchaPreview.squad.storyCaption}
                      </p>
                      <div className="mmui-story-metrics">
                        <span>{formatClock(sessionSeconds)}</span>
                        <span>{sessionStats.totalSets} séries</span>
                        <span>{formatNumberPt(Math.round(sessionStats.totalVolume))} kg</span>
                      </div>
                      <div className="mmui-story-actions">
                        <button
                          type="button"
                          className={aplaudiu ? 'mmui-react-btn is-active' : 'mmui-react-btn'}
                          aria-pressed={aplaudiu}
                          onClick={() => {
                            stopAutoCycle()
                            setAplaudiu((prev) => {
                              setAplausos((n) => (prev ? n - 1 : n + 1))
                              return !prev
                            })
                          }}
                        >
                          Boa série · {aplausos}
                        </button>
                        <button
                          type="button"
                          className="mmui-btn-secondary mmui-btn-compact"
                          onClick={() => setSquadView('vitrine')}
                        >
                          Ver vitrine de Lucas
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Barra de status + rodapé com abas + pausa */}
        <div className="mmui-statusbar" aria-live="polite">
          <span className={`mmui-status-label is-${currentScreen.statusTone}`}>
            <i aria-hidden="true" />
            {currentScreen.id === 'treino' && isRestingActive
              ? `Descanso ${formatClock(restLeft)}`
              : currentScreen.status}
          </span>
          <span className="mmui-note">{meteMarchaPreview.demoNote}</span>
        </div>

        <div className="mmui-footer">
          <div className="mmui-tabs" role="tablist" aria-label="Telas do app Mete Marcha">
            {SCREENS.map((screen, idx) => (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={screenIndex === idx}
                className={screenIndex === idx ? 'mmui-tab is-active' : 'mmui-tab'}
                onClick={() => selectScreen(idx)}
              >
                {screen.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="mmui-step"
            onClick={togglePause}
            aria-label={paused ? 'Retomar simulação' : 'Pausar simulação'}
            title={paused ? 'Retomar simulação' : 'Pausar simulação'}
          >
            {paused ? '▶' : '❚❚'}
          </button>
        </div>
      </div>
    </div>
  )
}
