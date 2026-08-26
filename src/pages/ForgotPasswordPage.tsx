import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: 'https://baajiestates.com/reset-password' })
    if (error) setError(error.message)
    else setSuccess(true)
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '70px 1rem', background: '#0a1628' }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '0.5rem' }}>FORGOT PASSWORD</h1>
        <p style={{ opacity: 0.5, marginBottom: '2rem' }}>Enter your email — we'll send a reset link</p>
        {success ? (
          <div style={{ background: '#14532d', padding: '20px', textAlign: 'center' }}>
            ✅ Reset link sent! Check your email.
            <br /><br />
            <Link to="/login" style={{ color: '#4a9eff' }}>Back to Login</Link>
          </div>
        ) : (
          <form onSubmit={handleReset}>
            {error && <div style={{ background: '#7f1d1d', padding: '12px', marginBottom: '1rem', fontSize: '0.88rem' }}>{error}</div>}
            <input type="email" placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)}
              style={{ width: '100%', padding: '14px 16px', background: '#0d1f3c', border: '1px solid #1a2f4e', color: 'white', fontSize: '1rem', outline: 'none', marginBottom: '1rem' }} required />
            <button type="submit" disabled={loading} style={{ width: '100%', padding: '14px', background: '#1a56db', color: 'white', border: 'none', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}>
              {loading ? 'SENDING...' : 'SEND RESET LINK'}
            </button>
            <p style={{ textAlign: 'center', marginTop: '1.5rem', opacity: 0.6, fontSize: '0.88rem' }}>
              <Link to="/login" style={{ color: '#4a9eff' }}>Back to Login</Link>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
