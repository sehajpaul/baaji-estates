import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Footer from '../components/Footer'

const navy = '#0a1628'
const box: React.CSSProperties = {
  width: '100%', padding: '1.3rem 1.2rem', background: 'white', border: '1px solid #dde3ee',
  color: navy, fontSize: '1.05rem', outline: 'none', marginBottom: '1.1rem', fontFamily: 'inherit'
}

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password !== confirm) { setError('Passwords do not match'); return }
    if (password.length < 6) { setError('Minimum 6 characters required'); return }
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.updateUser({ password })
    if (error) setError(error.message)
    else { setSuccess(true); setTimeout(() => navigate('/login'), 3000) }
    setLoading(false)
  }

  return (
    <div>
      <div style={{ background: '#f4f6fb', color: navy, minHeight: '100vh', padding: '110px 1.5rem 5rem' }}>
        <div style={{ maxWidth: '520px', margin: '0 auto', textAlign: 'center' }}>
          <img src="/logo-dark.png" alt="Baaji Estates" style={{ height: '64px', objectFit: 'contain', marginBottom: '2rem' }} />
          <h1 style={{ fontSize: '2.4rem', fontWeight: 900, marginBottom: '0.8rem' }}>RESET PASSWORD</h1>
          <p style={{ color: '#4a5568', marginBottom: '2.5rem' }}>Enter your new password.</p>
          {success ? (
            <div style={{ background: 'white', border: '1px solid #dde3ee', padding: '2rem' }}>Password changed. Redirecting to login…</div>
          ) : (
            <form onSubmit={handleReset} style={{ textAlign: 'left' }}>
              <input type="password" placeholder="New password" style={box} value={password} onChange={e => setPassword(e.target.value)} required />
              <input type="password" placeholder="Confirm new password" style={box} value={confirm} onChange={e => setConfirm(e.target.value)} required />
              {error && <p style={{ color: '#b91c1c', fontSize: '0.92rem', marginBottom: '1rem' }}>{error}</p>}
              <button type="submit" disabled={loading} style={{
                width: '100%', padding: '1.4rem', background: 'white', color: navy, border: '1px solid #dde3ee',
                fontWeight: 800, letterSpacing: '0.3em', fontSize: '0.85rem', cursor: 'pointer'
              }}>{loading ? 'UPDATING…' : 'UPDATE PASSWORD'}</button>
            </form>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}
