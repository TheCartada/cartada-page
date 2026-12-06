import { useCallback, useEffect, useRef, useState } from 'react'

type FormValues = Record<string, string>

function readStoredValues<T extends FormValues>(key: string, initialValues: T): T {
  if (typeof window === 'undefined') return initialValues

  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return initialValues

    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return initialValues

    const next: FormValues = { ...initialValues }
    for (const field of Object.keys(initialValues)) {
      const value = (parsed as Record<string, unknown>)[field]
      if (typeof value === 'string') {
        next[field] = value
      }
    }
    return next as T
  } catch {
    return initialValues
  }
}

/**
 * Persistência isolada do formulário.
 * A gravação é debounced e o storage só é removido quando o fluxo confirma envio ou cópia.
 */
export function useLocalStorageForm<T extends FormValues>(
  key: string,
  initialValues: T,
  debounceMs = 300,
) {
  const [values, setValuesState] = useState<T>(() => readStoredValues(key, initialValues))
  const hydrated = useRef(false)
  const timer = useRef<number | null>(null)
  const lastSaved = useRef<string | null>(null)

  useEffect(() => {
    if (!hydrated.current) {
      hydrated.current = true
      lastSaved.current = JSON.stringify(values)
      return
    }

    const serialized = JSON.stringify(values)
    if (serialized === lastSaved.current) return

    if (timer.current !== null) {
      window.clearTimeout(timer.current)
    }

    timer.current = window.setTimeout(() => {
      timer.current = null
      try {
        window.localStorage.setItem(key, serialized)
        lastSaved.current = serialized
      } catch {
        // Storage indisponível (modo privado, cota): o formulário continua funcionando.
      }
    }, debounceMs)

    return () => {
      if (timer.current !== null) {
        window.clearTimeout(timer.current)
        timer.current = null
      }
    }
  }, [values, key, debounceMs])

  const setField = useCallback(<K extends keyof T>(field: K, value: T[K]) => {
    setValuesState((current) => ({ ...current, [field]: value }) as T)
  }, [])

  const setValues = useCallback((next: T) => {
    setValuesState(next)
  }, [])

  const clearStorage = useCallback(() => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current)
      timer.current = null
    }
    try {
      window.localStorage.removeItem(key)
    } catch {
      // Sem storage, não há o que limpar.
    }
    lastSaved.current = null
  }, [key])

  return { values, setField, setValues, clearStorage }
}
