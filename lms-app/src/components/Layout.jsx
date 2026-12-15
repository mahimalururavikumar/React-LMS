import { useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useLMS } from '../context/LMSContext'

const links = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/courses', label: 'Courses' },
  { to: '/settings', label: 'Settings' },
]

export default function Layout() {
  const { state } = useLMS()
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const first = useRef(true)

  // Move focus to <main> on route change so keyboard/screen-reader users know the page changed
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    mainRef.current?.focus()
    window.scrollTo(0, 0)
  }, [pathname])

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
          <NavLink to="/" className="brand" aria-label="LearnHub home">
            <span aria-hidden="true">🎓</span> LearnHub
          </NavLink>
          <nav aria-label="Primary">
            <ul className="nav-list">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.end} className="nav-link">
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <span className="user-chip" title="Signed in user">
            <span className="avatar" aria-hidden="true">
              {state.user.name.trim().charAt(0).toUpperCase() || 'L'}
            </span>
            {state.user.name}
          </span>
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
