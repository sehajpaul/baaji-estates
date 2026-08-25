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
    setError('')
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: 'https://baajiestates.com/reset-password'
    })
    if (error) {
      setError(error.message)
    } else {
      setSuccess(true)
    }
    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: '70px 1rem 2rem'
    }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>FORGOT PASSWORD</h1>
        <p style={{ opacity: 0.5, marginBottom: '2rem', fontSize: '0.9rem' }}>
          Enter your email — we'll send you a reset link
        </p>

        {success ? (
          <div style={{
            background: '#00ff0020', border: '1px solid #00ff00',
            padding: '20px', color: '#00ff88', textAlign: 'center'
          }}>
            ✅ Reset link sent! Check your email inbox.
            <br /><br />
            <Link to="/login" style={{ color: '#4a9eff' }}>Back to Login</Link>
          </div>
        ) : (
          <form onSubmit={handleReset}>
            {error && (
              <div style={{
                background: '#ff000020', border: '1px solid #ff0000',
                padding: '12px', marginBottom: '1rem', color: '#ff6666', fontSize: '0.9rem'
              }}>
                {error}
              </div>
            )}
            <input
              type="email" placeholder="Your email address"
              value={email} onChange={e => setEmail(e.target.value)}
              style={{
                width: '100%', padding: '14px 16px', background: '#111',
                border: '1px solid #333', color: 'white', fontSize: '1rem',
                outline: 'none', marginBottom: '1rem'
              }} required
            />
            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '14px', background: 'white', color: 'black',
              border: 'none', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.05em'
            }}>
              {loading ? 'SENDING...' : 'SEND RESET LINK'}
            </button>
            <p style={{ textAlign: 'center', marginTop: '1.5rem', opacity: 0.6, fontSize: '0.9rem' }}>
              <Link to="/login" style={{ color: '#4a9eff' }}>Back to Login</Link>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
