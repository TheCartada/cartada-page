import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EASE } from '../lib/motion'

export function Board() {
  const reduce = useReducedMotion()
  const patternId = `board-lat-${useId().replace(/:/g, '')}`

  const draw = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration: 0.7, delay, ease: EASE },
        }

  return (
    <div className="board" aria-hidden="true">
      <svg viewBox="0 0 400 400">
        <defs>
          <pattern id={patternId} width="25" height="25" patternUnits="userSpaceOnUse">
            <path d="M12.5 3L22 12.5L12.5 22L3 12.5Z" fill="none" stroke="#262A2F" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="400" fill={`url(#${patternId})`} />
        <motion.path
          d="M200 20L380 200L200 380L20 200Z"
          fill="none"
          stroke="#3A3E44"
          strokeWidth="1"
          {...draw(0.15)}
        />
        <motion.path
          d="M110 110L290 290M290 110L110 290"
          stroke="#3A3E44"
          strokeWidth="1"
          {...draw(0.3)}
        />
        <motion.g
          transform="translate(200 200) scale(4.1) translate(-40 -40)"
          initial={reduce ? undefined : { opacity: 0 }}
          animate={reduce ? undefined : { opacity: 1 }}
          transition={reduce ? undefined : { duration: 0.6, delay: 0.45, ease: EASE }}
        >
          <path d="M40 3L57 20L40 37L23 20Z" fill="#F6F4EF" />
          <path d="M60 23L77 40L60 57L43 40Z" fill="#D9443A" />
          <path d="M40 43L57 60L40 77L23 60Z" fill="#F6F4EF" />
          <path d="M20 23L37 40L20 57L3 40Z" fill="#F6F4EF" />
        </motion.g>
        <motion.path
          d="M20 392H380M20 386V398M110 389V395M200 386V398M290 389V395M380 386V398"
          stroke="#5A5F66"
          strokeWidth="1"
          fill="none"
          {...draw(0.55)}
        />
        <motion.path
          d="M290 372L296 378L290 384L284 378Z"
          fill="#D9443A"
          initial={reduce ? undefined : { opacity: 0 }}
          animate={reduce ? undefined : { opacity: 1 }}
          transition={reduce ? undefined : { duration: 0.5, delay: 0.8, ease: EASE }}
        />
        <motion.path
          d="M4 4H22M4 4V22M396 396H378M396 396V378"
          stroke="#5A5F66"
          strokeWidth="1.5"
          fill="none"
          {...draw(0.7)}
        />
      </svg>
    </div>
  )
}
