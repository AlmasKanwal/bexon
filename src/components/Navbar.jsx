import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import './Navbar.css'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lastY, setLastY] = useState(0)
  const [hidden, setHidden] = useState(false)
  const location = useLocation()

  // Close drawer on route change
  useEffect(() => setMenuOpen(false), [location])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 50)
      if (y > lastY && y > 250) setHidden(true)
      else setHidden(false)
      setLastY(y)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lastY])

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -90, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: 'power4.out', delay: 3.0 }
    )
  }, [])

  // Lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        ref={navRef}
        className={[
          'navbar',
          scrolled ? 'navbar--scrolled' : '',
          hidden ? 'navbar--hidden' : '',
        ].join(' ')}
      >
        <div className="container navbar-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <span className="nav-logo-mark">B</span>
            <span className="nav-logo-text">EXON</span>
          </Link>

          {/* Desktop links */}
          <nav className="nav-links" aria-label="Primary navigation">
            {navLinks.map(l => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}>
                <span className="nav-link-inner">{l.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Right actions */}
          <div className="nav-actions">
            <a href="tel:8089091313" className="nav-phone">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
              </svg>
              <span>808-909-1313</span>
            </a>
            <Link to="/contact" className="btn-primary nav-cta">
              <span>Let's Talk</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
            <button
              className={`nav-burger${menuOpen ? ' nav-burger--open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div className={`nav-drawer${menuOpen ? ' nav-drawer--open' : ''}`} aria-hidden={!menuOpen}>
        <div className="drawer-bg" onClick={() => setMenuOpen(false)} />
        <div className="drawer-panel">
          <nav className="drawer-links">
            {navLinks.map((l, i) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}
                className={({ isActive }) => `drawer-link${isActive ? ' drawer-link--active' : ''}`}
                style={{ transitionDelay: menuOpen ? `${i * 0.07}s` : '0s' }}>
                <span className="dl-num">0{i + 1}</span>
                <span>{l.label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="drawer-footer">
            <Link to="/contact" className="btn-primary" style={{width: '100%', justifyContent: 'center'}}>
              <span>Let's Talk</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
            <a href="tel:8089091313" className="drawer-tel">808-909-1313</a>
          </div>
        </div>
      </div>
    </>
  )
}
