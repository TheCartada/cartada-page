import { useEffect, useState } from 'react'
import {
  cachedRvcVersion,
  fetchLatestRvcVersion,
  RVC_RELEASE_FALLBACK,
} from './rvcRelease'

/// Versão pronta para a tela: cache/fallback no primeiro paint e a tag mais
/// recente assim que a API responde.
export function useRvcVersion(): string {
  const [version, setVersion] = useState(() => cachedRvcVersion() ?? RVC_RELEASE_FALLBACK)

  useEffect(() => {
    let alive = true
    void fetchLatestRvcVersion().then((next) => {
      if (alive) setVersion(next)
    })
    return () => {
      alive = false
    }
  }, [])

  return version
}
