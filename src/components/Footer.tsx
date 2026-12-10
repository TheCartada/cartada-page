import { brand, CONTACT_EMAIL, footer } from '../data/content'
import { CartadaMark } from './CartadaMark'

type FooterProps = {
  onOpenPrivacy: () => void
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <a className="logo" href="#inicio" aria-label={brand.homeLabel}>
            <CartadaMark size={18} variant="mono" accent="right" />
            <b>{brand.name}</b>
            <span>{footer.tagline}</span>
          </a>
          {footer.cnpj ? <span className="footer-cnpj">{footer.cnpj}</span> : null}
        </div>

        <div className="footer-col">
          <span className="footer-label">{footer.emailLabel}</span>
          <a className="mono" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="footer-col">
          <span className="footer-label">{footer.linksLabel}</span>
          {footer.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="wrap footer-base">
        <span>{footer.copyright(new Date().getFullYear())}</span>
        <button type="button" className="footer-privacy-btn" onClick={onOpenPrivacy}>
          {footer.privacyLabel}
        </button>
      </div>
    </footer>
  )
}
