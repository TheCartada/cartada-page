import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

export type ConsultaRequest = { tipo: string; seq: number }

type ConsultaContextValue = {
  request: ConsultaRequest | null
  pedirTipo: (tipo: string) => void
}

const ConsultaContext = createContext<ConsultaContextValue | null>(null)

export function ConsultaProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<ConsultaRequest | null>(null)

  const pedirTipo = useCallback((tipo: string) => {
    setRequest((previous) => ({ tipo, seq: (previous?.seq ?? 0) + 1 }))
  }, [])

  const value = useMemo(() => ({ request, pedirTipo }), [request, pedirTipo])

  return <ConsultaContext.Provider value={value}>{children}</ConsultaContext.Provider>
}

export function useConsulta(): ConsultaContextValue {
  const context = useContext(ConsultaContext)
  if (!context) throw new Error('useConsulta precisa estar dentro de ConsultaProvider')
  return context
}
