import { services, servicesIntro } from '../data/content'

type ServicesProps = {
  onRequestTipo: (tipo: string) => void
}

export function Services({ onRequestTipo }: ServicesProps) {
  return (
    <section className="band" id="servicos">
      <div className="wrap">
        <div className="section-head">
          <h2>{servicesIntro.title}</h2>
          <p>{servicesIntro.description}</p>
        </div>

        <div className="svc-grid">
          {services.map((service) => (
            <article key={service.title} className="svc-card">
              <h3>{service.title}</h3>

              <p className="svc-problem">{service.problem}</p>

              <p className="svc-audience">
                <span className="svc-audience-label mono">Para quem</span>
                {service.audience}
              </p>

              <details className="svc-details">
                <summary className="mono">{service.technicalSummary}</summary>
                <ul>
                  {service.technicalItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>

              <a
                className="svc-action"
                href="#contato"
                onClick={(event) => {
                  event.preventDefault()
                  onRequestTipo(service.ctaTipo)
                }}
              >
                {service.actionLabel}
                <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                  <path
                    d="M2 8H13M9 4L13 8L9 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
