import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { meteMarchaPreview } from '../data/content'
import { EASE } from '../lib/motion'

const TICK_MS = 3400
const SCREENS = meteMarchaPreview.screens

/** Séries já marcadas no início da demonstração: exercício → quantidade feita. */
const INITIAL_DONE = [2, 0, 0]

export function MeteMarchaPreview() {
  const reducedMotion = useReducedMotion()
  const [index, setIndex] = useState(() => (reducedMotion ? 2 : 0))
  const [paused, setPaused] = useState(() => Boolean(reducedMotion))
  const [done, setDone] = useState<number[]>(INITIAL_DONE)
  const [shared, setShared] = useState(false)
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
      setIndex((current) => (current + 1) % SCREENS.length)
    }, TICK_MS)

    return () => window.clearInterval(timer)
  }, [inView, pageVisible, paused, reducedMotion])

  const currentScreen = SCREENS[index]

  const selectStep = (nextIndex: number) => {
    setIndex(nextIndex)
    setPaused(true)
    setShared(false)
  }

  // Marca ou desmarca a série clicada; séries são feitas em ordem.
  const toggleSet = (exerciseIndex: number, setIndexInExercise: number) => {
    setPaused(true)
    setDone((current) =>
      current.map((count, position) => {
        if (position !== exerciseIndex) return count
        return setIndexInExercise < count ? setIndexInExercise : setIndexInExercise + 1
      }),
    )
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
      selectStep((index + 1) % SCREENS.length)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      selectStep((index - 1 + SCREENS.length) % SCREENS.length)
    }
  }

  const totalSets = meteMarchaPreview.exercises.reduce((sum, item) => sum + item.sets.length, 0)
  const doneSets = done.reduce((sum, count) => sum + count, 0)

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
              <path d="M1 3.1a8.2 8.2 0 0 1 11 0M3.4 5.6a4.8 4.8 0 0 1 6.2 0" strokeWidth="1.2" strokeLinecap="round" />
              <circle cx="6.5" cy="8.5" r="0.9" fill="currentColor" stroke="none" />
            </svg>
            <svg width="19" height="9" viewBox="0 0 19 9" fill="none">
              <rect x="0.5" y="0.5" width="14.5" height="8" rx="2" stroke="currentColor" opacity="0.55" />
              <rect x="2" y="2" width="10" height="5" rx="1" fill="currentColor" />
              <path d="M17 3.2v2.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </span>
        </div>

        <div className="mmui-topbar">
          <div className="mmui-brand">
            <span className="mmui-logo" aria-hidden="true" />
            <span className="mmui-brand-name">Mete Marcha</span>
          </div>
          <span className="mmui-demo-pill">
            <i aria-hidden="true" />
            Modo demonstração
          </span>
        </div>

        <div className="mmui-body">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentScreen.id}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="mmui-stage"
            >
              {currentScreen.id === 'treino' ? (
                <div className="mmui-panel">
                  <div className="mmui-head">
                    <span className="mmui-title">{meteMarchaPreview.workoutName}</span>
                    <span className="mmui-mono">
                      {doneSets}/{totalSets} séries
                    </span>
                  </div>

                  <ul className="mmui-exercises">
                    {meteMarchaPreview.exercises.map((exercise, exerciseIndex) => (
                      <li key={exercise.name} className="mmui-exercise">
                        <div className="mmui-exercise-head">
                          <span>{exercise.name}</span>
                          <span className="mmui-mono">{exercise.target}</span>
                        </div>
                        <div className="mmui-sets">
                          {exercise.sets.map((load, setPosition) => {
                            const isDone = setPosition < done[exerciseIndex]
                            return (
                              <button
                                key={`${exercise.name}-${setPosition}`}
                                type="button"
                                className={isDone ? 'mmui-set is-done' : 'mmui-set'}
                                aria-pressed={isDone}
                                aria-label={`${exercise.name}, série ${setPosition + 1}, ${load}`}
                                onClick={() => toggleSet(exerciseIndex, setPosition)}
                              >
                                <span className="mmui-set-num">{setPosition + 1}</span>
                                <span>{load}</span>
                              </button>
                            )
                          })}
                        </div>
                      </li>
                    ))}
                  </ul>

                  <button type="button" className="mmui-btn-primary" onClick={() => selectStep(1)}>
                    Concluir série e descansar
                  </button>
                </div>
              ) : null}

              {currentScreen.id === 'descanso' ? (
                <div className="mmui-panel mmui-rest">
                  <span className="mmui-cap">DESCANSO</span>
                  <span className="mmui-rest-clock">{meteMarchaPreview.rest.remaining}</span>
                  <span className="mmui-mono">de {meteMarchaPreview.rest.total}</span>
                  <div className="mmui-track" aria-hidden="true">
                    <div
                      className="mmui-track-fill"
                      style={{ width: `${meteMarchaPreview.rest.percent}%` }}
                    />
                  </div>
                  <span className="mmui-rest-next">{meteMarchaPreview.rest.next}</span>
                  <div className="mmui-row">
                    <button type="button" className="mmui-btn-outline" onClick={() => selectStep(0)}>
                      Pular descanso
                    </button>
                    <button type="button" className="mmui-btn-primary" onClick={() => selectStep(2)}>
                      Finalizar treino
                    </button>
                  </div>
                </div>
              ) : null}

              {currentScreen.id === 'resumo' ? (
                <div className="mmui-panel">
                  <div className="mmui-head">
                    <span className="mmui-title">Treino concluído</span>
                    <span className="mmui-pill is-green">salvo no aparelho</span>
                  </div>
                  <div className="mmui-tiles">
                    {meteMarchaPreview.summaryTiles.map((tile) => (
                      <div key={tile.label} className="mmui-tile">
                        <span className="mmui-cap">{tile.label}</span>
                        <span className="mmui-tile-val">{tile.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mmui-achievement">
                    <span className="mmui-check" aria-hidden="true">
                      ✓
                    </span>
                    <span>{meteMarchaPreview.achievement}</span>
                  </div>
                  <div className="mmui-row">
                    <button
                      type="button"
                      className="mmui-btn-outline"
                      onClick={() => setShared(true)}
                    >
                      {shared ? 'Card pronto para enviar' : 'Compartilhar card'}
                    </button>
                    <button type="button" className="mmui-btn-primary" onClick={() => selectStep(3)}>
                      Publicar no squad
                    </button>
                  </div>
                </div>
              ) : null}

              {currentScreen.id === 'squad' ? (
                <div className="mmui-panel">
                  <div className="mmui-head">
                    <span className="mmui-title">{meteMarchaPreview.squadName}</span>
                    <span className="mmui-mono">{meteMarchaPreview.storyNote}</span>
                  </div>
                  <div className="mmui-story">
                    <span className="mmui-cap">STORY · {meteMarchaPreview.storyAuthor}</span>
                    <p className="mmui-story-caption">{meteMarchaPreview.storyCaption}</p>
                    <span className="mmui-mono">
                      {meteMarchaPreview.workoutName} · {doneSets}/{totalSets} séries
                    </span>
                  </div>
                  <div className="mmui-row">
                    {meteMarchaPreview.storyReactions.map((reaction) => (
                      <span key={reaction} className="mmui-chip">
                        {reaction}
                      </span>
                    ))}
                    <button type="button" className="mmui-btn-outline" onClick={() => selectStep(0)}>
                      Novo treino
                    </button>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mmui-statusbar" aria-live="polite">
          <span className={`mmui-status-label is-${currentScreen.statusTone}`}>
            <i aria-hidden="true" />
            {currentScreen.status}
          </span>
          <span className="mmui-note">{meteMarchaPreview.demoNote}</span>
        </div>

        <div className="mmui-footer">
          <div className="mmui-tabs" role="tablist" aria-label="Telas do app Mete Marcha">
            {SCREENS.map((screen, screenIndex) => (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={index === screenIndex}
                className={index === screenIndex ? 'mmui-tab is-active' : 'mmui-tab'}
                onClick={() => selectStep(screenIndex)}
              >
                {screen.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="mmui-step"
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
