import { motion } from 'motion/react'
import { services, servicesIntro } from '../data/content'
import { EASE, fadeUp, stagger } from '../lib/motion'
import { CartadaMark } from './CartadaMark'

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
            <motion.article
              key={service.title}
              className="svc-card"
              variants={fadeUp}
              whileHover={{ y: -2, transition: { duration: 0.2, ease: EASE } }}
            >
              <CartadaMark
                size={30}
                variant={service.mark.variant}
                accent={service.mark.accent}
                rotated={service.mark.rotated}
              />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
