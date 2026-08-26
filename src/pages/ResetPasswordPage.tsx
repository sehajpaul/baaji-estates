import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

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
    const { error } = await supabase.auth.updateUser({ password })
    if (error) setError(error.message)
    else { setSuccess(true); setTimeout(() => navigate('/login'), 3000) }
    setLoading(false)
  }

  const inp: React.CSSProperties = { width: '100%', padding: '14px 16px', background: '#0d1f3c', border: '1px solid #1a2f4e', color: 'white', fontSize: '1rem', outline: 'none', marginBottom: '1rem' }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '70px 1rem', background: '#0a1628' }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '0.5rem' }}>RESET PASSWORD</h1>
        <p style={{ opacity: 0.5, marginBottom: '2rem' }}>Enter your new password</p>
        {success ? (
          <div style={{ background: '#14532d', padding: '20px', textAlign: 'center' }}>✅ Password changed! Redirecting to login...</div>
        ) : (
          <form onSubmit={handleReset}>
            {error && <div style={{ background: '#7f1d1d', padding: '12px', marginBottom: '1rem', fontSize: '0.88rem' }}>{error}</div>}
            <input type="password" placeholder="New password" value={password} onChange={e => setPassword(e.target.value)} style={inp} required />
            <input type="password" placeholder="Confirm new password" value={confirm} onChange={e => setConfirm(e.target.value)} style={inp} required />
            <button type="submit" disabled={loading} style={{ width: '100%', padding: '14px', background: '#1a56db', color: 'white', border: 'none', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}>
              {loading ? 'UPDATING...' : 'UPDATE PASSWORD'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
