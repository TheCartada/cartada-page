import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { terminal, valeteSequence } from '../data/content'
import { EASE } from '../lib/motion'

const TICK_MS = 2200

export function ValeteTerminal() {
  const [index, setIndex] = useState(0)
  const [inView, setInView] = useState(true)
  const [pageVisible, setPageVisible] = useState(true)
  const terminalRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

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
    if (reducedMotion || !inView || !pageVisible) return

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % valeteSequence.length)
    }, TICK_MS)

    return () => window.clearInterval(timer)
  }, [inView, pageVisible, reducedMotion])

  const current = valeteSequence[index]
  const completed = current.state === 'COMPLETED'

  return (
    <div ref={terminalRef} className="term" role="group" aria-label={terminal.ariaLabel}>
      <div className="term-bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <pre>{terminal.command.join('\n')}</pre>

      <div className="term-meta">
        <div>
          <span className="term-key">{terminal.labels.tarefa}</span>
          <span>{terminal.task}</span>
        </div>
        <div>
          <span className="term-key">{terminal.labels.tentativa}</span>
          <span>
            {current.attempt}/{terminal.attemptTotal}
          </span>
        </div>
        <div>
          <span className="term-key">{terminal.labels.estado}</span>
          <span className={completed ? 'term-state is-done' : 'term-state'} aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`${index}-${current.state}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                {current.state}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>
      </div>

      <div className="cards">
        <div className={current.active === 'dev' ? 'card card-dev is-on' : 'card card-dev'}>
          <span className="suit" aria-hidden="true">
            {'♥\uFE0E'}
          </span>
          <div>
            <div className="card-name">{terminal.cards.dev.name}</div>
            <div className="card-status">{current.dev}</div>
          </div>
        </div>

        <div className={current.active === 'qa' ? 'card card-qa is-on' : 'card card-qa'}>
          <span className="suit" aria-hidden="true">
            {'♠\uFE0E'}
          </span>
          <div>
            <div className="card-name">{terminal.cards.qa.name}</div>
            <div className="card-status">{current.qa}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
