import { motion } from 'motion/react'
import { process } from '../data/content'
import { EASE, fadeUp, stagger } from '../lib/motion'

export function Process() {
  return (
    <section className="band" id="processo">
      <div className="wrap">
        <div className="section-head">
          <h2>{process.title}</h2>
          <p>{process.description}</p>
        </div>

        <div className="ruler" aria-hidden="true">
          <svg viewBox="0 0 1000 40" preserveAspectRatio="none">
            <motion.path
              d="M0 28H1000"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: EASE }}
            />
            <motion.path
              d="M1 18V38M250 22V34M500 22V34M750 22V34M999 18V38"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
            />
          </svg>
        </div>

        <motion.div
          className="steps"
          initial="hidden"
          whileInView="visible"
          variants={stagger}
          viewport={{ once: true, amount: 0.2 }}
        >
          {process.steps.map((step) => (
            <motion.div key={step.title} variants={fadeUp}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
