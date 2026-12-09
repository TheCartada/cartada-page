import { useId } from 'react'
import { motion } from 'motion/react'
import { hero } from '../data/content'
import { EASE, fadeUp, stagger } from '../lib/motion'
import { CartadaMark } from './CartadaMark'
import { DiamondBullet } from './DiamondBullet'

export function Hero() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const latticeId = `${uid}-lattice`
  const diamondMask = `${uid}-diamond`
  const crossMask = `${uid}-cross`

  return (
    <section className="hero band" id="inicio">
      <div className="wrap hero-wrap">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div className="kicker mono" variants={fadeUp}>
            <DiamondBullet size={8} tone="current" />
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

        <motion.div
          className="board"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <svg viewBox="0 0 400 400">
            <defs>
              <pattern
                id={latticeId}
                width="25"
                height="25"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M12.5 3L22 12.5L12.5 22L3 12.5Z"
                  fill="none"
                  stroke="#262A2F"
                  strokeWidth="1"
                />
              </pattern>

              <mask id={diamondMask} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="400">
                <motion.path
                  d="M200 20L380 200L200 380L20 200Z"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55, ease: EASE, delay: 0.1 }}
                />
              </mask>

              <mask id={crossMask} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="400">
                <motion.path
                  d="M110 110L290 290M290 110L110 290"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55, ease: EASE, delay: 0.18 }}
                />
              </mask>
            </defs>

            <motion.rect
              width="400"
              height="400"
              fill={`url(#${latticeId})`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease: EASE }}
            />

            <path
              d="M200 20L380 200L200 380L20 200Z"
              fill="none"
              stroke="#3A3E44"
              strokeWidth="1"
              strokeDasharray="4 5"
              mask={`url(#${diamondMask})`}
            />
            <path
              d="M110 110L290 290M290 110L110 290"
              stroke="#3A3E44"
              strokeWidth="1"
              strokeDasharray="4 5"
              mask={`url(#${crossMask})`}
            />

            <g transform="translate(200 200) scale(4.1) translate(-40 -40)">
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.22 }}
              >
                <CartadaMark size={80} variant="brand" accent="right" />
              </motion.g>
            </g>

            <motion.path
              d="M20 392H380"
              fill="none"
              stroke="#5A5F66"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
            />
            <motion.path
              d="M20 386V398M110 389V395M200 386V398M290 389V395M380 386V398"
              fill="none"
              stroke="#5A5F66"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, ease: EASE, delay: 0.36 }}
            />

            <motion.path
              d="M290 372L296 378L290 384L284 378Z"
              fill="#A9ADB3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE, delay: 0.44 }}
            />
            <motion.path
              d="M4 4H22M4 4V22M396 396H378M396 396V378"
              fill="none"
              stroke="#5A5F66"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.4 }}
            />
          </svg>
        </motion.div>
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
