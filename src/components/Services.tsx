import { motion } from 'motion/react'
import { services, servicesIntro } from '../data/content'
import { fadeUp, stagger } from '../lib/motion'

export function Services() {
  return (
    <section className="band" id="servicos">
      <div className="wrap">
        <div className="section-head">
          <h2>{servicesIntro.title}</h2>
          <p>{servicesIntro.description}</p>
        </div>

        <motion.div
          className="svc-grid"
          initial="hidden"
          whileInView="visible"
          variants={stagger}
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service) => (
            <motion.article key={service.title} className="svc-card" variants={fadeUp}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
