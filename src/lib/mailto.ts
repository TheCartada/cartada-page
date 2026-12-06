import type { ContactValues } from '../data/content'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TRUNCATION_MARK = '\n\n[mensagem truncada]'

export type ContactMessage = {
  subject: string
  body: string
  text: string
}

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim())
}

export function buildContactMessage(values: ContactValues): ContactMessage {
  const subject = `Pedido de consultoria — ${values.tipo}${
    values.empresa ? ` — ${values.empresa}` : ''
  }`

  const body = [
    `Nome: ${values.nome}`,
    `Empresa: ${values.empresa || '—'}`,
    `E-mail: ${values.email}`,
    `Telefone: ${values.tel || '—'}`,
    `Necessidade: ${values.tipo}`,
    `Prazo: ${values.prazo}`,
    '',
    'Sobre o projeto:',
    values.desc,
  ].join('\n')

  return { subject, body, text: `Assunto: ${subject}\n\n${body}` }
}

function limitBody(body: string, maxChars: number): string {
  if (body.length <= maxChars) return body
  const room = Math.max(0, maxChars - TRUNCATION_MARK.length)
  return `${body.slice(0, room).trimEnd()}${TRUNCATION_MARK}`
}

/**
 * Função pura de composição do mailto.
 * O corpo é limitado antes do encode para não gerar URLs longas demais.
 */
export function buildMailto(
  email: string,
  subject: string,
  body: string,
  maxChars: number,
): string {
  const safeBody = limitBody(body, maxChars)
  return `mailto:${email.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(safeBody)}`
}

export function buildContactMailto(
  values: ContactValues,
  email: string,
  maxChars: number,
): { mailto: string; message: ContactMessage } {
  const message = buildContactMessage(values)
  return {
    mailto: buildMailto(email, message.subject, message.body, maxChars),
    message,
  }
}
