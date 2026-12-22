import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react'
import { projects, type ProjectFeature } from '../data/content'
import { useRvcVersion } from '../lib/useRvcVersion'
import { DiamondBullet } from './DiamondBullet'

const AlamedaPreview = lazy(() =>
  import('./AlamedaPreview').then((module) => ({ default: module.AlamedaPreview })),
)
const CronFlowPreview = lazy(() =>
  import('./CronFlowPreview').then((module) => ({ default: module.CronFlowPreview })),
)
const MeteMarchaPreview = lazy(() =>
  import('./MeteMarchaPreview').then((module) => ({ default: module.MeteMarchaPreview })),
)
const RvcPreview = lazy(() =>
  import('./RvcPreview').then((module) => ({ default: module.RvcPreview })),
)
const ValeteTerminal = lazy(() =>
  import('./ValeteTerminal').then((module) => ({ default: module.ValeteTerminal })),
)

type ProjectsProps = {
  onRequestTipo: (tipo: string) => void
}

const previews: Record<ProjectFeature['id'], LazyExoticComponent<ComponentType>> = {
  cronflow: CronFlowPreview,
  valete: ValeteTerminal,
  rvc: RvcPreview,
  alameda: AlamedaPreview,
  metemarcha: MeteMarchaPreview,
}

function FeaturePreview({ id, name }: { id: ProjectFeature['id']; name: string }) {
  const Preview = previews[id]
  return (
    <Suspense
      fallback={
        <div
          className="feature-preview-placeholder mono"
          role="status"
          aria-label={`Carregando demonstração de ${name}`}
        >
          Carregando demonstração…
        </div>
      }
    >
      <Preview />
    </Suspense>
  )
}

export function Projects({ onRequestTipo }: ProjectsProps) {
  const rvcVersion = useRvcVersion()

  return (
    <section className="band proj" id="projetos">
      <div className="wrap">
        <div className="section-head">
          <h2>{projects.title}</h2>
          <p>{projects.description}</p>
        </div>

        <div className="features-list">
          {projects.features.map((feature) => (
            <article
              key={feature.id}
              className={feature.id === 'metemarcha' ? 'feature feature--mete' : 'feature'}
              id={feature.anchorId}
            >
              <span className="corner c1" aria-hidden="true" />
              <span className="corner c2" aria-hidden="true" />

              <div>
                <div className="feature-title-row">
                  {feature.iconSrc ? (
                    <img
                      className="feature-icon"
                      src={feature.iconSrc}
                      alt={feature.iconAlt ?? ''}
                      width="44"
                      height="44"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : null}
                  <h3>{feature.name}</h3>
                  {feature.proLabel ? (
                    <span className="feature-pro-badge mono">
                      <i aria-hidden="true" />
                      {feature.proLabel}
                    </span>
                  ) : null}
                  <span className="sim-badge mono">{feature.simulationLabel}</span>
                </div>

                <p className="feature-summary">{feature.summary}</p>

                {feature.highlights ? (
                  <ul className="feature-highlights" aria-label={`Recursos do ${feature.name}`}>
                    {feature.highlights.map((highlight) => (
                      <li key={highlight} className="mono">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <dl className="feature-brief">
                  <div>
                    <dt className="mono">Problema</dt>
                    <dd>{feature.problem}</dd>
                  </div>
                  <div>
                    <dt className="mono">Para quem</dt>
                    <dd>{feature.audience}</dd>
                  </div>
                </dl>

                <details className="feature-specs">
                  <summary className="mono">{projects.specsSummary}</summary>
                  <div className="feature-specs-body">
                    <p className="feature-meta">
                      <span>{feature.stack}</span>
                      <span className="mono">
                        {feature.id === 'rvc' ? rvcVersion : feature.reference}
                      </span>
                    </p>

                    <ul className="facts">
                      {feature.facts.map((fact) => (
                        <li key={fact.strong}>
                          <DiamondBullet className="fact-bullet" size={8} tone="current" />
                          <span>
                            <b>{fact.strong}</b> {fact.text}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="flow" aria-label={feature.flowLabel}>
                      {feature.flow.map((state, position) => (
                        <span key={state} className="flow-item">
                          {position > 0 ? <i aria-hidden="true" /> : null}
                          <span
                            className={
                              state === feature.endState ? 'flow-state end' : 'flow-state'
                            }
                          >
                            {state}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                </details>

                <div className="feature-actions">
                  <a
                    className="btn btn-ink"
                    href="#contato"
                    onClick={(event) => {
                      event.preventDefault()
                      onRequestTipo(feature.ctaTipo)
                    }}
                  >
                    {feature.ctaLabel}
                  </a>

                  {feature.externalHref && feature.externalLabel && !feature.externalQuiet ? (
                    <a
                      className="btn btn-line"
                      href={feature.externalHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${feature.externalLabel} (abre em nova aba)`}
                    >
                      {feature.externalLabel}
                      <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                        <path
                          d="M5 3H13V11M13 3L3 13"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        />
                      </svg>
                    </a>
                  ) : null}

                  {feature.downloadHref && feature.downloadLabel ? (
                    <a
                      className="btn btn-line"
                      href={feature.downloadHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${feature.downloadLabel} (abre em nova aba)`}
                    >
                      {feature.downloadLabel}
                      <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                        <path
                          d="M8 2V11M4 7.5L8 11.5L12 7.5M3 14H13"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        />
                      </svg>
                    </a>
                  ) : feature.downloadPendingLabel ? (
                    <button
                      type="button"
                      className="btn btn-line btn-download-pending"
                      disabled
                      aria-disabled="true"
                      title="Download público em preparação"
                    >
                      <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                        <path
                          d="M8 2V11M4 7.5L8 11.5L12 7.5M3 14H13"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        />
                      </svg>
                      <span>{feature.downloadPendingLabel}</span>
                      {feature.downloadPendingNote ? (
                        <span className="btn-soon mono">{feature.downloadPendingNote}</span>
                      ) : null}
                    </button>
                  ) : null}
                </div>

                {feature.externalHref && feature.externalLabel && feature.externalQuiet ? (
                  <p className="feature-quiet-row">
                    <a
                      href={feature.externalHref}
                      target={feature.externalHref.startsWith('http') ? '_blank' : undefined}
                      rel={
                        feature.externalHref.startsWith('http')
                          ? 'noopener noreferrer'
                          : undefined
                      }
                    >
                      {feature.externalLabel}
                    </a>
                  </p>
                ) : null}
              </div>

              <div className="feature-preview">
                <FeaturePreview id={feature.id} name={feature.name} />
              </div>
            </article>
          ))}
        </div>

        <div className="next">
          {projects.nextSlots.map((slot) => (
            <div key={slot.label} className="slot">
              <span className="label">{slot.label}</span>
              <p>
                {slot.text}
                {slot.linkLabel ? (
                  <>
                    {' '}
                    <a href="#contato">{slot.linkLabel}</a>
                  </>
                ) : null}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
