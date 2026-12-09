import { useEffect, useRef, useState } from 'react'
import { a11y, brand, hero, nav } from '../data/content'
import { CartadaMark } from './CartadaMark'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null
      if (!target) return
      if (buttonRef.current?.contains(target)) return
      if (document.getElementById('primary-nav')?.contains(target)) return
      setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)')
    const onChange = () => {
      if (desktop.matches) setOpen(false)
    }
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className="top">
      <div className="top-inner">
        <a className="logo" href="#inicio" aria-label={brand.homeLabel}>
          <CartadaMark size={26} variant="brand" accent="right" />
          <b>{brand.name}</b>
        </a>

        <nav id="primary-nav" className={open ? 'nav is-open' : 'nav'} aria-label={a11y.navLabel}>
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={close}>
              {item.label}
            </a>
          ))}
          <a className="btn btn-red nav-cta-mobile" href="#contato" onClick={close}>
            {hero.ctaPrimary}
          </a>
        </nav>

        <div className="top-actions">
          <a className="btn btn-line header-cta" href="#contato">
            {hero.ctaPrimary}
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="menu-btn"
            aria-label={open ? a11y.closeMenu : a11y.openMenu}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
