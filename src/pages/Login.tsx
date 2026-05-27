import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../services/api'
import { setAuth } from '../store/authSlice'
import { AppDispatch } from '../store/store'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  const login = async () => {
    if (!email || !password) { setError('Please fill in all fields.'); return }
    try {
      setLoading(true)
      setError('')
      const res = await api.post('/auth/login', { email, password })
      dispatch(setAuth({ user: res.data.user, token: res.data.token }))
      navigate('/dashboard')
    } catch {
      setError('Invalid credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const S: Record<string, React.CSSProperties> = {
    page: {
      minHeight: '100vh', background: 'var(--navy)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '2rem', position: 'relative', overflow: 'hidden',
    },
    grid: {
      position: 'absolute', inset: 0,
      backgroundImage: 'linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px)',
      backgroundSize: '60px 60px',
    },
    card: {
      background: 'var(--navy-mid)', border: '1px solid rgba(201,168,76,0.15)',
      padding: '3.5rem', width: '100%', maxWidth: 440,
      position: 'relative', zIndex: 1,
    },
    logo: {
      fontFamily: 'var(--font-display)', fontSize: '1.6rem',
      fontWeight: 600, color: 'var(--gold)', letterSpacing: '0.15em',
      display: 'block', marginBottom: '0.5rem', textAlign: 'center' as const,
    },
    subtitle: {
      fontSize: '0.65rem', fontWeight: 500, letterSpacing: '0.2em',
      textTransform: 'uppercase' as const, color: 'rgba(248,244,237,0.4)',
      textAlign: 'center' as const, marginBottom: '3rem',
    },
    divider: { width: 40, height: 1, background: 'var(--gold)', margin: '0 auto 2.5rem' },
    label: {
      display: 'block', fontSize: '0.6rem', fontWeight: 500,
      letterSpacing: '0.2em', textTransform: 'uppercase' as const,
      color: 'rgba(248,244,237,0.5)', marginBottom: '0.5rem',
    },
    input: {
      width: '100%', background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(201,168,76,0.2)', color: 'var(--white)',
      padding: '0.9rem 1rem', fontSize: '0.85rem', outline: 'none',
      marginBottom: '1.2rem', transition: 'border-color 0.3s',
    },
    btn: {
      width: '100%', background: loading ? 'rgba(201,168,76,0.6)' : 'var(--gold)',
      color: 'var(--navy)', padding: '1rem', border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
      fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.2em',
      textTransform: 'uppercase' as const, marginTop: '0.5rem', transition: 'background 0.3s',
    },
    error: {
      fontSize: '0.75rem', color: 'var(--danger)',
      marginBottom: '1rem', textAlign: 'center' as const, letterSpacing: '0.02em',
    },
    back: {
      display: 'block', textAlign: 'center' as const, marginTop: '2rem',
      fontSize: '0.65rem', color: 'rgba(248,244,237,0.4)',
      letterSpacing: '0.1em', transition: 'color 0.3s',
    },
  }

  return (
    <div style={S.page}>
      <div style={S.grid} />
      <div style={S.card}>
        <Link to='/' style={S.logo}>CUPOLA.</Link>
        <div style={S.subtitle}>Admin Portal</div>
        <div style={S.divider} />

        <label style={S.label}>Email Address</label>
        <input
          style={S.input}
          type='email'
          placeholder='admin@cupola.com'
          value={email}
          onChange={e => setEmail(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && login()}
          onFocus={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(201,168,76,0.6)'}
          onBlur={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(201,168,76,0.2)'}
        />

        <label style={S.label}>Password</label>
        <input
          style={S.input}
          type='password'
          placeholder='••••••••'
          value={password}
          onChange={e => setPassword(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && login()}
          onFocus={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(201,168,76,0.6)'}
          onBlur={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(201,168,76,0.2)'}
        />

        {error && <div style={S.error}>{error}</div>}

        <button style={S.btn} onClick={login} disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <Link to='/' style={S.back}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--gold)'}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(248,244,237,0.4)'}>
          ← Back to Website
        </Link>
      </div>
    </div>
  )
}
