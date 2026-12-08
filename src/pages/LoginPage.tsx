import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Footer from '../components/Footer'

const navy = '#0a1628'
const box: React.CSSProperties = {
  width: '100%', padding: '1.3rem 1.2rem', background: 'white', border: '1px solid #dde3ee',
  color: navy, fontSize: '1.05rem', outline: 'none', marginBottom: '1.1rem', fontFamily: 'inherit'
}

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

  return (
    <div>
      <div style={{ background: '#f4f6fb', color: navy, minHeight: '100vh', padding: '110px 1.5rem 5rem' }}>
        <div style={{ maxWidth: '520px', margin: '0 auto', textAlign: 'center' }}>
          <img src="/logo-dark.png" alt="Baaji Estates" style={{ height: '64px', objectFit: 'contain', marginBottom: '2rem' }} />
          <h1 style={{ fontSize: '2.8rem', fontWeight: 900, marginBottom: '0.8rem' }}>WELCOME BACK</h1>
          <p style={{ color: '#4a5568', marginBottom: '3rem' }}>Sign in to your account</p>
          <form onSubmit={handleLogin} style={{ textAlign: 'left' }}>
            <input type="email" placeholder="Email Address" style={box} value={email} onChange={e => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" style={box} value={password} onChange={e => setPassword(e.target.value)} required />
            {error && <p style={{ color: '#b91c1c', fontSize: '0.92rem', marginBottom: '1rem' }}>{error}</p>}
            <div style={{ textAlign: 'right', marginBottom: '1.8rem' }}>
              <Link to="/forgot-password" style={{ color: '#4a5568', fontSize: '0.9rem', textDecoration: 'underline' }}>Forgot password?</Link>
            </div>
            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '1.4rem', background: 'white', color: navy, border: '1px solid #dde3ee',
              fontWeight: 800, letterSpacing: '0.35em', fontSize: '0.9rem', cursor: 'pointer'
            }}>{loading ? 'SIGNING IN…' : 'SIGN IN'}</button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  )
}
