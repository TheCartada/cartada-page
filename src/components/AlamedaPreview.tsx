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

export function AlamedaPreview() {
  const [loadState, setLoadState] = useState<LoadState>('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (loadState !== 'loading') return
    const timer = window.setTimeout(() => setLoadState('error'), LOAD_TIMEOUT_MS)
    return () => window.clearTimeout(timer)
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
            aria-label="Ver demonstração (abre em nova aba)"
          >
            Ver demonstração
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
      {loadState === 'loading' ? (
        <div className="alameda-phone-poster">
          <img
            src="/projects/alameda-hero.webp"
            alt={HERO_ALT}
            width={640}
            height={1149}
            decoding="async"
          />
          <p role="status">Carregando a loja…</p>
        </div>
      ) : null}
    </div>
  )
}
