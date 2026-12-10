import { useId } from 'react'
import { motion } from 'motion/react'
import { hero } from '../data/content'
import { EASE, fadeUp, stagger } from '../lib/motion'
import { CartadaMark } from './CartadaMark'
import { DiamondBullet } from './DiamondBullet'

export function Hero() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const latticeId = `${uid}-lattice`

  return (
    <section className="hero band" id="inicio">
      <div className="wrap hero-wrap">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div className="kicker mono" variants={fadeUp}>
            <DiamondBullet size={8} tone="accent" />
            {hero.kicker}
          </motion.div>

          <motion.h1 variants={fadeUp}>
            {hero.useAlternativeTitle ? hero.titleAlternative : hero.title}
          </motion.h1>

          <motion.p className="hero-lead" variants={fadeUp}>
            {hero.lead}
          </motion.p>

          <motion.div className="hero-ctas" variants={fadeUp}>
            <a className="btn btn-red" href="#contato">
              {hero.ctaPrimary}
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M2 8H13M9 4L13 8L9 12" fill="none" stroke="#fff" strokeWidth="1.6" />
              </svg>
            </a>
            <a className="btn btn-line" href="#projetos">
              {hero.ctaSecondary}
            </a>
          </motion.div>
        </motion.div>

        <motion.aside
          className="hero-board"
          aria-label={hero.flowBoard.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE, delay: 0.08 }}
        >
          <svg className="hero-board-grid" aria-hidden="true">
            <defs>
              <pattern id={latticeId} width="24" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M12 3L21 12L12 21L3 12Z"
                  fill="none"
                  stroke="#262A2F"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${latticeId})`} />
          </svg>

          <span className="hero-board-corner c1" aria-hidden="true" />
          <span className="hero-board-corner c2" aria-hidden="true" />

          <div className="hero-board-head">
            <div className="hero-board-brand">
              <CartadaMark size={28} variant="brand" accent="right" />
              <div>
                <span className="hero-board-kicker mono">{hero.flowBoard.label}</span>
                <p className="hero-board-caption">{hero.flowBoard.caption}</p>
              </div>
            </div>
          </div>

          <ol className="hero-flow-list">
            {hero.flowBoard.steps.map((step, idx) => {
              const isFinal = idx === hero.flowBoard.steps.length - 1
              return (
                <li
                  key={step.stage}
                  className={isFinal ? 'hero-flow-step is-final' : 'hero-flow-step'}
                >
                  <div className="hero-flow-rail" aria-hidden="true">
                    <DiamondBullet size={9} tone={isFinal ? 'accent' : 'paper'} />
                    {!isFinal ? <span className="hero-flow-line" /> : null}
                  </div>
                  <div className="hero-flow-card">
                    <span className="hero-flow-stage mono">{step.stage}</span>
                    <p className="hero-flow-title">{step.title}</p>
                    <p>{step.detail}</p>
                    <span className="hero-flow-output mono">{step.output}</span>
                  </div>
                </li>
              )
            })}
          </ol>

          <div className="hero-board-foot">
            <span className="hero-board-ruler" aria-hidden="true" />
            <a className="hero-board-link mono" href="#processo">
              {hero.flowBoard.linkLabel}
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                <path
                  d="M2 8H13M9 4L13 8L9 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
            </a>
          </div>
        </motion.aside>
      </div>

      <div className="wrap areas">
        {hero.areas.map((area) => (
          <div key={area.label}>
            <span>{area.label}</span>
            {area.text}
          </div>
        ))}
      </div>
    </section>
  )
}
