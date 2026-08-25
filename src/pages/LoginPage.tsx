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
    if (error) {
      setError(error.message)
    } else {
      navigate('/')
    }
    setLoading(false)
  }

  const inputStyle = {
    width: '100%', padding: '14px 16px', background: '#111',
    border: '1px solid #333', color: 'white', fontSize: '1rem',
    outline: 'none', marginBottom: '1rem'
  }

  return (
    <div style={{
      minHeight: '100vh', paddingTop: '70px', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: '70px 1rem 2rem'
    }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>LOGIN</h1>
        <p style={{ opacity: 0.5, marginBottom: '2rem', fontSize: '0.9rem' }}>Welcome back to Baaji Estates</p>

        {error && (
          <div style={{ background: '#ff000020', border: '1px solid #ff0000', padding: '12px', marginBottom: '1rem', color: '#ff6666', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <input
            type="email" placeholder="Email address"
            value={email} onChange={e => setEmail(e.target.value)}
            style={inputStyle} required
          />
          <input
            type="password" placeholder="Password"
            value={password} onChange={e => setPassword(e.target.value)}
            style={inputStyle} required
          />

          {/* Forgot Password Link */}
          <div style={{ textAlign: 'right', marginBottom: '1.5rem', marginTop: '-0.5rem' }}>
            <Link to="/forgot-password" style={{ color: '#4a9eff', fontSize: '0.85rem' }}>
              Forgot Password?
            </Link>
          </div>

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '14px', background: 'white', color: 'black',
            border: 'none', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.05em'
          }}>
            {loading ? 'LOGGING IN...' : 'LOGIN'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', opacity: 0.6, fontSize: '0.9rem' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: '#4a9eff' }}>Register</Link>
        </p>
      </div>
    </div>
  )
}
