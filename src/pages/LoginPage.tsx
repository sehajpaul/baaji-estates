import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError(error.message)
    else navigate('/')
    setLoading(false)
  }

  const inp: React.CSSProperties = {
    width: '100%', padding: '14px 16px', background: '#0d1f3c',
    border: '1px solid #1a2f4e', color: 'white', fontSize: '1rem', outline: 'none', marginBottom: '1rem'
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '70px 1rem', background: '#0a1628' }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <img src="/logo.png" alt="Baaji Estates" style={{ height: '50px', objectFit: 'contain', filter: 'brightness(0) invert(1)', marginBottom: '2rem', display: 'block' }} />
        <h1 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '0.5rem' }}>LOGIN</h1>
        <p style={{ opacity: 0.5, marginBottom: '2rem', fontSize: '0.9rem' }}>Welcome back to Baaji Estates</p>
        {error && <div style={{ background: '#7f1d1d', padding: '12px', marginBottom: '1rem', fontSize: '0.88rem' }}>{error}</div>}
        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} style={inp} required />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={inp} required />
          <div style={{ textAlign: 'right', marginBottom: '1.5rem', marginTop: '-0.5rem' }}>
            <Link to="/forgot-password" style={{ color: '#4a9eff', fontSize: '0.85rem' }}>Forgot Password?</Link>
          </div>
          <button type="submit" disabled={loading} style={{ width: '100%', padding: '14px', background: '#1a56db', color: 'white', border: 'none', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}>
            {loading ? 'LOGGING IN...' : 'LOGIN'}
          </button>
        </form>
      </div>
    </div>
  )
}
