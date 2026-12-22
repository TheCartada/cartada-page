import { useEffect, useState } from 'react'

const STORE_URL = 'https://thecartada.github.io/loja-roupas-masculina/'
const LOAD_TIMEOUT_MS = 10_000

type LoadState = 'loading' | 'loaded' | 'error'

const HERO_ALT =
  "Tela da loja demonstração Alameda no celular: modelo em frente à loja com o título 'Vestir bem, sem complicar.' e o selo 'Loja demonstração — dados fictícios'."

function AlamedaShots() {
  return (
    <figure className="alameda-preview">
      <img
        src="/projects/alameda-hero.webp"
        alt={HERO_ALT}
        width={640}
        height={1149}
        loading="lazy"
        decoding="async"
      />
      <img
        src="/projects/alameda-catalogo.webp"
        alt="Catálogo da loja demonstração Alameda no celular: sapato de couro marrom por R$ 349,90 com tamanhos de 38 a 43 e calça chino por R$ 269,90 com tamanhos de 38 a 48."
        width={640}
        height={1149}
        loading="lazy"
        decoding="async"
      />
    </figure>
  )
}

type HintPhase = 'show' | 'hide' | 'gone'

export function AlamedaPreview() {
  const [loadState, setLoadState] = useState<LoadState>('loading')
  const [attempt, setAttempt] = useState(0)
  const [hintPhase, setHintPhase] = useState<HintPhase>('show')

  useEffect(() => {
    if (loadState !== 'loading') return
    const timer = window.setTimeout(() => setLoadState('error'), LOAD_TIMEOUT_MS)
    return () => window.clearTimeout(timer)
  }, [loadState, attempt])

  useEffect(() => {
    if (loadState !== 'loaded') return
    setHintPhase('show')
    const hideTimer = window.setTimeout(() => setHintPhase('hide'), 4000)
    const goneTimer = window.setTimeout(() => setHintPhase('gone'), 4400)
    return () => {
      window.clearTimeout(hideTimer)
      window.clearTimeout(goneTimer)
    }
  }, [loadState, attempt])

  const retry = () => {
    setLoadState('loading')
    setAttempt((current) => current + 1)
  }

  if (loadState === 'error') {
    return (
      <div className="alameda-live-fallback">
        <AlamedaShots />
        <p className="alameda-live-fallback-actions">
          <a
            className="btn btn-line"
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver demonstração da loja Alameda (abre em nova aba)"
          >
            Ver demonstração da loja Alameda
          </a>
          <button type="button" className="btn btn-line" onClick={retry}>
            Tentar de novo
          </button>
        </p>
      </div>
    )
  }

  return (
    <div className="alameda-phone">
      <iframe
        key={attempt}
        className="alameda-phone-frame"
        src={STORE_URL}
        title="Demonstração — Alameda"
        loading="lazy"
        onLoad={() => setLoadState('loaded')}
        onError={() => setLoadState('error')}
      />
      {loadState === 'loaded' && hintPhase !== 'gone' ? (
        <p
          className={
            hintPhase === 'hide'
              ? 'alameda-scroll-hint is-leaving'
              : 'alameda-scroll-hint'
          }
          aria-hidden="true"
        >
          <svg
            className="alameda-scroll-hint-icon"
            viewBox="0 0 16 16"
            width="14"
            height="14"
          >
            <path
              d="M3 5.5 8 10.5 13 5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Role para explorar a loja
        </p>
      ) : null}
      {loadState === 'loading' ? (
        <div className="alameda-phone-poster">
          <img
            src="/projects/alameda-hero.webp"
            alt={HERO_ALT}
            width={640}
            height={1149}
            loading="lazy"
            decoding="async"
          />
          <p role="status">Carregando a loja…</p>
        </div>
      ) : null}
    </div>
  )
}
