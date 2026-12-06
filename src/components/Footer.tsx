import { brand, CONTACT_EMAIL, footer } from '../data/content'
import { CartadaMark } from './CartadaMark'

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <a className="logo" href="#inicio" aria-label={brand.homeLabel}>
            <CartadaMark size={18} variant="mono" accent="right" />
            <b>{brand.name}</b>
            <span>{footer.tagline}</span>
          </a>
          <span className="footer-cnpj">{footer.cnpj}</span>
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
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="wrap footer-base">
        <span>{footer.copyright(new Date().getFullYear())}</span>
        <span className="mono">{brand.tagline}</span>
      </div>
    </footer>
  )
}
