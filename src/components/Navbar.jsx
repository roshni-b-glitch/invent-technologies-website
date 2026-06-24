/* src/components/Navbar.jsx */
import React, { useState, useEffect } from 'react'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Home',     href: '#hero' },
  { label: 'Courses',  href: '#courses' },
  { label: 'Mission',  href: '#mission' },
  { label: 'About',    href: '#about' },
  { label: 'Students', href: '#students' },
  { label: 'Contact',  href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">

        {/* Logo */}
        <a href="#hero" className="navbar__brand" onClick={close}>
          <img
            src="/logo.jpg"
            alt="Invent Technologies"
            className="navbar__logo-img"
          />
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">INVENT</span>
            <span className="navbar__brand-sub">Technologies</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="navbar__links">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="navbar__link">{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="navbar__cta">Enroll Now</a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen((p) => !p)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`navbar__drawer ${menuOpen ? 'navbar__drawer--open' : ''}`}>
        {NAV_LINKS.map((l) => (
          <a key={l.label} href={l.href} className="navbar__drawer-link" onClick={close}>
            {l.label}
          </a>
        ))}
        <a href="#contact" className="navbar__cta navbar__drawer-cta" onClick={close}>
          Enroll Now
        </a>
      </div>
    </nav>
  )
}
