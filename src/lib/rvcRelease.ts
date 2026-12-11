// Versão publicada em TheCartada/.rvc-assets.
//
// A versão mostrada nos cards vem da API pública do GitHub (com cache local),
// para acompanhar a última release sem precisar de deploy. O valor abaixo é só
// o fallback do primeiro paint e de quem está offline; o script
// scripts/sync-rvc-version.mjs (no repositório rvc) mantém este fallback em dia.
//
// Este arquivo não importa React: pode ser usado por dados, testes e scripts.
export const RVC_ASSETS_REPO = 'TheCartada/.rvc-assets'
export const RVC_ASSETS_URL = `https://github.com/${RVC_ASSETS_REPO}`
export const RVC_RELEASES_URL = `${RVC_ASSETS_URL}/releases`
/// O GitHub resolve este caminho sempre para a release mais recente, então os
/// downloads não ficam presos a uma tag antiga quando uma nova versão sai.
export const RVC_LATEST_DOWNLOAD_URL = `${RVC_ASSETS_URL}/releases/latest/download`
export const RVC_RELEASE_FALLBACK = 'v1.0.2'

const RELEASE_API = `https://api.github.com/repos/${RVC_ASSETS_REPO}/releases/latest`
const CACHE_KEY = 'rvc:latest-release'
const CACHE_TTL_MS = 15 * 60 * 1000
const FETCH_TIMEOUT_MS = 8000

type ReleaseCache = { version: string; at: number }

function isValidVersion(value: unknown): value is string {
  return typeof value === 'string' && /^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(value)
}

/// Versão em cache (se ainda estiver dentro do TTL); null quando não há.
export function cachedRvcVersion(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const cache = JSON.parse(raw) as Partial<ReleaseCache>
    if (!isValidVersion(cache.version) || typeof cache.at !== 'number') return null
    if (Date.now() - cache.at > CACHE_TTL_MS) return null
    return cache.version
  } catch {
    return null
  }
}

function writeCache(version: string) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify({ version, at: Date.now() }))
  } catch {
    // Navegação privada ou storage bloqueado: segue sem cache.
  }
}

async function requestLatestVersion(): Promise<string> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  try {
    const response = await fetch(RELEASE_API, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
    if (!response.ok) throw new Error(`GitHub API ${response.status}`)
    const release = (await response.json()) as { tag_name?: unknown }
    if (!isValidVersion(release.tag_name)) throw new Error('tag inesperada')
    writeCache(release.tag_name)
    return release.tag_name
  } finally {
    clearTimeout(timer)
  }
}

let pending: Promise<string> | null = null

/// Última tag da .rvc-assets. Nunca rejeita: cai no fallback se a API falhar.
export function fetchLatestRvcVersion(): Promise<string> {
  const cached = cachedRvcVersion()
  if (cached) return Promise.resolve(cached)
  if (!pending) {
    pending = requestLatestVersion()
      .catch(() => RVC_RELEASE_FALLBACK)
      .finally(() => {
        pending = null
      })
  }
  return pending
}
