import { process } from '../data/content'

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
            <path
              d="M0 28H1000"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M1 18V38M250 22V34M500 22V34M750 22V34M999 18V38"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        <div className="steps">
          {process.steps.map((step) => (
            <div key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
