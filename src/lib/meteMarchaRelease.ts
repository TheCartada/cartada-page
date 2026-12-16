// Configuração de download e versão do Mete Marcha no site da CARTADA.
//
// Enquanto não houver URL pública real, o card mostra o botão desabilitado
// "Baixar para Android · EM BREVE" (nada de Play Store inventada). Quando o
// APK público (ou link da Google Play) existir, basta definir
// VITE_METE_MARCHA_DOWNLOAD_URL no ambiente da Vercel ou preencher
// METE_MARCHA_DOWNLOAD_FALLBACK abaixo — o botão no card ativa automaticamente
// sem precisar mexer em Projects.tsx ou content.ts.
export const METE_MARCHA_VERSION = 'v2.16.5'

const METE_MARCHA_DOWNLOAD_FALLBACK = ''

export const METE_MARCHA_DOWNLOAD_URL =
  (import.meta.env.VITE_METE_MARCHA_DOWNLOAD_URL as string | undefined)?.trim() ||
  METE_MARCHA_DOWNLOAD_FALLBACK

export const METE_MARCHA_DOWNLOAD_LABEL = 'Baixar para Android'
export const METE_MARCHA_DOWNLOAD_PENDING_LABEL = 'Baixar para Android'
export const METE_MARCHA_DOWNLOAD_PENDING_NOTE = 'Em breve'
