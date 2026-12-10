import { useEffect, useRef } from 'react'
import { CONTACT_EMAIL, privacyPolicy } from '../data/content'

type PrivacyModalProps = {
  open: boolean
  onClose: () => void
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      if (!dialog.open) dialog.showModal()
      closeButtonRef.current?.focus()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="privacy-dialog"
      aria-labelledby="privacy-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      <div className="privacy-card">
        <div className="privacy-head">
          <div>
            <span className="label mono">{privacyPolicy.kicker}</span>
            <h2 id="privacy-title">{privacyPolicy.title}</h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="privacy-close mono"
            onClick={onClose}
            aria-label={privacyPolicy.closeLabel}
          >
            Fechar
          </button>
        </div>

        <div className="privacy-body">
          {privacyPolicy.sections.map((section) => (
            <section key={section.heading} className="privacy-section">
              <h3>{section.heading}</h3>
              <p>{section.body}</p>
            </section>
          ))}
          <p className="privacy-contact">
            {privacyPolicy.contactPrefix}{' '}
            <a className="mono" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </div>
    </dialog>
  )
}
