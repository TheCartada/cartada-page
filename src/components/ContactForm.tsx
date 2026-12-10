import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  CONTACT_EMAIL,
  contact,
  formLimits,
  initialContactValues,
  prazos,
  tipos,
  type ContactValues,
  type FieldName,
} from '../data/content'
import { useLocalStorageForm } from '../hooks/useLocalStorageForm'
import { buildContactMailto, isValidEmail } from '../lib/mailto'
import { EASE } from '../lib/motion'
import { DiamondBullet } from './DiamondBullet'

export type ContactRequest = { tipo: string; nonce: number }

type ContactFormProps = {
  request?: ContactRequest
  onOpenPrivacy: () => void
}

type CopyState = 'idle' | 'copied' | 'error'

const requiredFields: FieldName[] = ['nome', 'email', 'tipo', 'desc']

function validateField(field: FieldName, value: string): string | undefined {
  switch (field) {
    case 'nome':
      return value.trim() ? undefined : contact.form.nome.error
    case 'email':
      return isValidEmail(value) ? undefined : contact.form.email.error
    case 'tipo':
      return value ? undefined : contact.form.tipo.error
    case 'desc':
      return value.trim().length >= formLimits.descMin ? undefined : contact.form.desc.error
    default:
      return undefined
  }
}

function describedBy(...ids: Array<string | false | undefined>): string | undefined {
  const value = ids.filter(Boolean).join(' ')
  return value || undefined
}

export function ContactForm({ request, onOpenPrivacy }: ContactFormProps) {
  const { values, setField, clearStorage } = useLocalStorageForm<ContactValues>(
    formLimits.storageKey,
    initialContactValues,
    formLimits.debounceMs,
  )
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [consent, setConsent] = useState(false)
  const [consentError, setConsentError] = useState<string | undefined>()
  const [summaryError, setSummaryError] = useState(false)
  const [submitted, setSubmitted] = useState<ContactValues | null>(null)
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const pendingFocus = useRef(false)
  const reducedMotion = useReducedMotion()

  const doneMessage = useMemo(
    () =>
      submitted
        ? buildContactMailto(submitted, CONTACT_EMAIL, formLimits.mailtoMaxChars)
        : null,
    [submitted],
  )

  const updateField = useCallback(
    (field: FieldName, value: string) => {
      setField(field, value)
      setErrors((current) => {
        if (!current[field]) return current
        const nextError = validateField(field, value)
        const next = { ...current }
        if (nextError) next[field] = nextError
        else delete next[field]
        return next
      })
    },
    [setField],
  )

  const focusTipo = useCallback(() => {
    const select = document.getElementById('tipo')
    if (!pendingFocus.current || !select) return
    pendingFocus.current = false
    select.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'center',
    })
    select.focus({ preventScroll: true })
  }, [reducedMotion])

  useEffect(() => {
    if (!request) return
    pendingFocus.current = true
    setSubmitted(null)
    setCopyState('idle')
    updateField('tipo', request.tipo)

    const frame = window.requestAnimationFrame(focusTipo)
    return () => window.cancelAnimationFrame(frame)
  }, [request, focusTipo, updateField])

  useEffect(() => {
    if (copyState !== 'copied') return
    const timer = window.setTimeout(() => setCopyState('idle'), 2500)
    return () => window.clearTimeout(timer)
  }, [copyState])

  useEffect(() => {
    if (submitted === null) focusTipo()
  }, [submitted, focusTipo])

  const handleBlur = (field: FieldName) => {
    const error = validateField(field, values[field])
    setErrors((current) => {
      const next = { ...current }
      if (error) next[field] = error
      else delete next[field]
      return next
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: Partial<Record<FieldName, string>> = {}
    for (const field of requiredFields) {
      const error = validateField(field, values[field])
      if (error) nextErrors[field] = error
    }

    setErrors(nextErrors)

    const nextConsentError = consent ? undefined : contact.form.consentError
    setConsentError(nextConsentError)

    const firstInvalid = requiredFields.find((field) => nextErrors[field])
    if (firstInvalid || nextConsentError) {
      setSummaryError(true)
      document.getElementById(firstInvalid ?? 'privacidade')?.focus()
      return
    }

    setSummaryError(false)
    setCopyState('idle')
    setSubmitted({ ...values })
  }

  const handleCopy = async () => {
    if (!doneMessage) return
    try {
      await navigator.clipboard.writeText(doneMessage.message.text)
      setCopyState('copied')
      clearStorage()
    } catch {
      setCopyState('error')
    }
  }

  const handleMailClick = () => {
    setCopyState('idle')
    clearStorage()
  }

  const handleEdit = () => {
    setCopyState('idle')
    setSubmitted(null)
  }

  return (
    <section className="band contact" id="contato">
      <div className="wrap contact-wrap">
        <div className="contact-side">
          <div className="kicker mono">
            <DiamondBullet size={8} tone="current" />
            {contact.kicker}
          </div>
          <h2>{contact.title}</h2>
          <p className="contact-description">{contact.description}</p>

          <ul className="contact-points">
            {contact.points.map((point) => (
              <li key={point}>
                <DiamondBullet
                  className="point-bullet"
                  size={10}
                  tone="paper"
                />
                {point}
              </li>
            ))}
          </ul>

          <p className="contact-mail">
            {contact.emailPrefix}{' '}
            <a className="mono" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <div className="contact-panel">
          <AnimatePresence mode="wait" initial={false}>
            {submitted && doneMessage ? (
              <motion.div
                key="done"
                className="done"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE }}
                onAnimationComplete={() =>
                  document.getElementById('contato-done')?.scrollIntoView({
                    behavior: reducedMotion ? 'auto' : 'smooth',
                    block: 'nearest',
                  })
                }
              >
                <h3 id="contato-done">{contact.done.title}</h3>
                <p>
                  {contact.done.description}{' '}
                  <span className="mono">{CONTACT_EMAIL}</span>.
                </p>
                <pre>{doneMessage.message.text}</pre>

                <div className="done-actions">
                  <a
                    className="btn btn-red"
                    href={doneMessage.mailto}
                    onClick={handleMailClick}
                  >
                    {contact.done.mailButton}
                  </a>
                  <button
                    className={copyState === 'copied' ? 'btn btn-line copy-btn is-copied' : 'btn btn-line copy-btn'}
                    type="button"
                    onClick={handleCopy}
                  >
                    {copyState === 'copied'
                      ? contact.done.copiedButton
                      : copyState === 'error'
                        ? contact.done.copyErrorButton
                        : contact.done.copyButton}
                  </button>
                  <button className="btn btn-line" type="button" onClick={handleEdit}>
                    {contact.done.editButton}
                  </button>
                </div>

                <span className="visually-hidden" role="status" aria-live="polite">
                  {copyState === 'copied'
                    ? 'Mensagem copiada.'
                    : copyState === 'error'
                      ? 'Não foi possível copiar a mensagem.'
                      : ''}
                </span>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="form"
                noValidate
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE }}
                onAnimationComplete={focusTipo}
              >
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="nome">
                      {contact.form.nome.label}
                      <span className="field-required">*</span>
                    </label>
                    <input
                      id="nome"
                      name="nome"
                      autoComplete="name"
                      required
                      value={values.nome}
                      onChange={(event) => updateField('nome', event.target.value)}
                      onBlur={() => handleBlur('nome')}
                      aria-invalid={errors.nome ? true : undefined}
                      aria-describedby={describedBy(errors.nome && 'nome-error')}
                    />
                    {errors.nome ? (
                      <span className="field-error" id="nome-error">
                        {errors.nome}
                      </span>
                    ) : null}
                  </div>

                  <div className="field">
                    <label htmlFor="empresa">{contact.form.empresa.label}</label>
                    <input
                      id="empresa"
                      name="empresa"
                      autoComplete="organization"
                      value={values.empresa}
                      onChange={(event) => updateField('empresa', event.target.value)}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="email">
                      {contact.form.email.label}
                      <span className="field-required">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(event) => updateField('email', event.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={describedBy(errors.email && 'email-error')}
                    />
                    {errors.email ? (
                      <span className="field-error" id="email-error">
                        {errors.email}
                      </span>
                    ) : null}
                  </div>

                  <div className="field">
                    <label htmlFor="tel">
                      {contact.form.tel.label}{' '}
                      <small>{contact.form.tel.hint}</small>
                    </label>
                    <input
                      id="tel"
                      name="tel"
                      type="tel"
                      autoComplete="tel"
                      value={values.tel}
                      onChange={(event) => updateField('tel', event.target.value)}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="tipo">
                      {contact.form.tipo.label}
                      <span className="field-required">*</span>
                    </label>
                    <select
                      id="tipo"
                      name="tipo"
                      required
                      value={values.tipo}
                      onChange={(event) => updateField('tipo', event.target.value)}
                      onBlur={() => handleBlur('tipo')}
                      aria-invalid={errors.tipo ? true : undefined}
                      aria-describedby={describedBy(errors.tipo && 'tipo-error')}
                    >
                      {tipos.map((tipo) => (
                        <option key={tipo} value={tipo}>
                          {tipo}
                        </option>
                      ))}
                    </select>
                    {errors.tipo ? (
                      <span className="field-error" id="tipo-error">
                        {errors.tipo}
                      </span>
                    ) : null}
                  </div>

                  <div className="field">
                    <label htmlFor="prazo">{contact.form.prazo.label}</label>
                    <select
                      id="prazo"
                      name="prazo"
                      value={values.prazo}
                      onChange={(event) => updateField('prazo', event.target.value)}
                    >
                      {prazos.map((prazo) => (
                        <option key={prazo} value={prazo}>
                          {prazo}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="desc">
                    {contact.form.desc.label}
                    <span className="field-required">*</span>
                  </label>
                  <textarea
                    id="desc"
                    name="desc"
                    required
                    placeholder={contact.form.desc.placeholder}
                    value={values.desc}
                    onChange={(event) => updateField('desc', event.target.value)}
                    onBlur={() => handleBlur('desc')}
                    aria-invalid={errors.desc ? true : undefined}
                    aria-describedby={describedBy(
                      'desc-counter',
                      errors.desc && 'desc-error',
                    )}
                  />
                  <div className="field-meta" id="desc-counter">
                    <span>{contact.form.desc.counter(values.desc.length)}</span>
                    <span>{contact.form.desc.helper}</span>
                  </div>
                  {errors.desc ? (
                    <span className="field-error" id="desc-error">
                      {errors.desc}
                    </span>
                  ) : null}
                </div>

                <div className="field field-consent">
                  <label className="consent-label" htmlFor="privacidade">
                    <input
                      id="privacidade"
                      name="privacidade"
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(event) => {
                        const checked = event.target.checked
                        setConsent(checked)
                        if (checked) setConsentError(undefined)
                      }}
                      aria-invalid={consentError ? true : undefined}
                      aria-describedby={describedBy(consentError && 'privacidade-error')}
                    />
                    <span>
                      {contact.form.consentPrefix}{' '}
                      <button
                        type="button"
                        className="privacy-inline-btn"
                        onClick={onOpenPrivacy}
                      >
                        {contact.form.consentLink}
                      </button>{' '}
                      {contact.form.consentSuffix}
                      <span className="field-required">*</span>
                    </span>
                  </label>
                  {consentError ? (
                    <span className="field-error" id="privacidade-error">
                      {consentError}
                    </span>
                  ) : null}
                </div>

                {summaryError ? (
                  <p className="form-status" role="alert">
                    {contact.form.summaryError}
                  </p>
                ) : null}

                <div className="form-actions">
                  <button className="btn btn-red" type="submit">
                    {contact.form.submit}
                  </button>
                  <span className="fine">{contact.form.privacy}</span>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
