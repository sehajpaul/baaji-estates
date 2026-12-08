import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Footer from '../components/Footer'

const navy = '#0a1628'
const box: React.CSSProperties = {
  width: '100%', padding: '1.3rem 1.2rem', background: 'white', border: '1px solid #dde3ee',
  color: navy, fontSize: '1.05rem', outline: 'none', marginBottom: '1.1rem', fontFamily: 'inherit'
}
const btn: React.CSSProperties = {
  width: '100%', padding: '1.4rem', background: 'white', color: navy, border: '1px solid #dde3ee',
  fontWeight: 800, letterSpacing: '0.3em', fontSize: '0.85rem', cursor: 'pointer'
}

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` })
    if (error) setError(error.message)
    else setSuccess(true)
    setLoading(false)
  }

  return (
    <div>
      <div style={{ background: '#f4f6fb', color: navy, minHeight: '100vh', padding: '110px 1.5rem 5rem' }}>
        <div style={{ maxWidth: '520px', margin: '0 auto', textAlign: 'center' }}>
          <img src="/logo-dark.png" alt="Baaji Estates" style={{ height: '64px', objectFit: 'contain', marginBottom: '2rem' }} />
          <h1 style={{ fontSize: '2.4rem', fontWeight: 900, marginBottom: '0.8rem' }}>FORGOT PASSWORD</h1>
          <p style={{ color: '#4a5568', marginBottom: '2.5rem' }}>Enter your email and we'll send you a reset link.</p>
          {success ? (
            <div style={{ background: 'white', border: '1px solid #dde3ee', padding: '2rem', lineHeight: 1.8 }}>
              Reset link sent. Please check your email (and spam folder).<br /><br />
              <Link to="/login" style={{ textDecoration: 'underline', fontWeight: 700 }}>Back to login</Link>
            </div>
          ) : (
            <form onSubmit={handleReset} style={{ textAlign: 'left' }}>
              <input type="email" placeholder="Email Address" style={box} value={email} onChange={e => setEmail(e.target.value)} required />
              {error && <p style={{ color: '#b91c1c', fontSize: '0.92rem', marginBottom: '1rem' }}>{error}</p>}
              <button type="submit" disabled={loading} style={btn}>{loading ? 'SENDING…' : 'SEND RESET LINK'}</button>
              <p style={{ textAlign: 'center', marginTop: '1.6rem' }}>
                <Link to="/login" style={{ color: '#4a5568', textDecoration: 'underline' }}>Back to login</Link>
              </p>
            </form>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}
