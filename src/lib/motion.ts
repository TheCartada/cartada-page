import type { Variants } from 'motion/react'

/** Curva única do projeto: entrada física, sem overshoot. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** Duração padrão das entradas (faixa exigida: 0,4 s a 0,6 s). */
export const DURATION = 0.5

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION, ease: EASE },
  },
}

export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}
