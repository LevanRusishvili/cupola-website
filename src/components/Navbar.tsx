import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '../store/store'
import { logout } from '../store/authSlice'

const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Team', href: '/#team' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const user = useSelector((state: RootState) => state.auth.user)
  const dispatch = useDispatch<AppDispatch>()
  const location = useLocation()
  const isDashboard = location.pathname === '/dashboard'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const styles: Record<string, React.CSSProperties> = {
    nav: {
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '1.4rem 5vw',
      background: scrolled ? 'rgba(11,22,40,0.97)' : 'linear-gradient(to bottom,rgba(11,22,40,0.95),rgba(11,22,40,0))',
      borderBottom: scrolled ? '1px solid rgba(201,168,76,0.12)' : 'none',
      transition: 'all 0.4s',
    },
    logo: {
      fontFamily: 'var(--font-display)',
      fontSize: '1.7rem', fontWeight: 600,
      color: 'var(--gold)', letterSpacing: '0.15em',
    },
    links: {
      display: 'flex', gap: '2.5rem', listStyle: 'none',
    },
    link: {
      fontSize: '0.68rem', fontWeight: 500,
      letterSpacing: '0.18em', textTransform: 'uppercase' as const,
      color: 'rgba(248,244,237,0.7)',
      transition: 'color 0.3s',
      cursor: 'pointer',
    },
    cta: {
      background: 'transparent',
      border: '1px solid var(--gold)',
      color: 'var(--gold)',
      padding: '0.5rem 1.4rem',
      fontSize: '0.65rem', fontWeight: 500,
      letterSpacing: '0.18em', textTransform: 'uppercase' as const,
      cursor: 'pointer',
      transition: 'all 0.3s',
    },
  }

  return (
    <nav style={styles.nav}>
      <Link to='/' style={styles.logo}>CUPOLA.</Link>

      {!isDashboard && (
        <ul style={styles.links}>
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} style={styles.link}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(248,244,237,0.7)')}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {user ? (
          <>
            <Link to='/dashboard' style={{ ...styles.link, opacity: 1, color: 'var(--gold)' }}>
              Dashboard
            </Link>
            <button style={styles.cta} onClick={() => dispatch(logout())}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--gold)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--navy)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--gold)' }}>
              Logout
            </button>
          </>
        ) : (
          <Link to='/login'>
            <button style={styles.cta}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--gold)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--navy)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--gold)' }}>
              Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  )
}
