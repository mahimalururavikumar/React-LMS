import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useLMS } from '../context/LMSContext'

const baseLinks = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/courses', label: 'Courses' },
  { to: '/assignments', label: 'Assignments' },
  { to: '/profile', label: 'Profile' },
  { to: '/settings', label: 'Settings' },
]

export default function Layout() {
  const { state, hasPermission } = useLMS()
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const menuBtnRef = useRef(null)
  const first = useRef(true)
  const [menuOpen, setMenuOpen] = useState(false)

  const links = hasPermission('studio:access')
    ? [
        ...baseLinks.slice(0, 3),
        { to: '/studio', label: 'Studio' },
        ...baseLinks.slice(3),
      ]
    : baseLinks

  // Move focus to <main> on route change so keyboard/screen-reader users know the page changed
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    mainRef.current?.focus()
    window.scrollTo(0, 0)
  }, [pathname])

  // Close mobile nav on Escape
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuBtnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => {
        e.preventDefault()
        mainRef.current?.focus()
      }}>
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <div className="header-bar">
            <NavLink to="/" className="brand" aria-label="LearnHub home" onClick={closeMenu}>
              <span aria-hidden="true">🎓</span> LearnHub
            </NavLink>

            <div className="header-actions">
              <NavLink
                to="/profile"
                className="user-chip"
                aria-label={`Profile for ${state.user.name}`}
                onClick={closeMenu}
              >
                <span className="avatar" aria-hidden="true">
                  {state.user.name.trim().charAt(0).toUpperCase() || 'L'}
                </span>
                <span className="user-name">{state.user.name}</span>
              </NavLink>

              <button
                ref={menuBtnRef}
                type="button"
                className="nav-toggle"
                aria-expanded={menuOpen}
                aria-controls="primary-nav"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
              </button>
            </div>
          </div>

          <nav
            id="primary-nav"
            aria-label="Primary"
            className={`primary-nav ${menuOpen ? 'is-open' : ''}`}
          >
            <ul className="nav-list">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.end} className="nav-link" onClick={closeMenu}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" ref={mainRef} tabIndex={-1} className="container main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          Built with React, React Router and Context API · Data from a local data.js ·
          Designed to WCAG 2.1 AA practices
        </div>
      </footer>
    </>
  )
}
