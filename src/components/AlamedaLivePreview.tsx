import { useEffect, useState } from 'react'

const STORE_URL = 'https://thecartada.github.io/loja-roupas-masculina/'
const LOAD_TIMEOUT_MS = 10_000
const PANEL_ID = 'alameda-live-panel'

type LoadState = 'loading' | 'loaded' | 'error'

export function AlamedaLivePreview({
  fallbackHref,
  fallbackLabel = 'Ver demonstração',
}: {
  fallbackHref?: string
  fallbackLabel?: string
}) {
  const [open, setOpen] = useState(false)
  const [loadState, setLoadState] = useState<LoadState>('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!open || loadState !== 'loading') return
    const timer = window.setTimeout(() => setLoadState('error'), LOAD_TIMEOUT_MS)
    return () => window.clearTimeout(timer)
  }, [open, loadState, attempt])

  const mountIframe = () => {
    setLoadState('loading')
    setAttempt((current) => current + 1)
  }

  const toggle = () => {
    const next = !open
    setOpen(next)
    if (next) mountIframe()
  }

  const handleLoad = () => setLoadState('loaded')
  const handleError = () => setLoadState('error')

  return (
    <div className="feature-live">
      <button
        type="button"
        className="btn btn-line alameda-live-toggle"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={toggle}
      >
        {open ? 'Fechar a prévia da loja' : 'Ver a loja funcionando aqui'}
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>

      {open ? (
        <div
          id={PANEL_ID}
          className="alameda-live-panel"
          role="region"
          aria-label="Loja Alameda funcionando dentro da página"
        >
          <div className="alameda-phone">
            {loadState === 'error' ? (
              <div className="alameda-phone-fallback">
                <p>A loja não carregou aqui dentro.</p>
                <a
                  className="btn btn-ink"
                  href={fallbackHref ?? STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {fallbackLabel}
                </a>
                <button type="button" className="btn btn-line" onClick={mountIframe}>
                  Tentar novamente
                </button>
              </div>
            ) : (
              <>
                <iframe
                  key={attempt}
                  className="alameda-phone-frame"
                  src={STORE_URL}
                  title="Demonstração — Alameda"
                  loading="lazy"
                  onLoad={handleLoad}
                  onError={handleError}
                />
                {loadState === 'loading' ? (
                  <p className="alameda-phone-loading" role="status">
                    Carregando a loja…
                  </p>
                ) : null}
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  )
}
