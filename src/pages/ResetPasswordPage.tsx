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
    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.updateUser({ password })
    if (error) {
      setError(error.message)
    } else {
      setSuccess(true)
      setTimeout(() => navigate('/login'), 3000)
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
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: '70px 1rem 2rem'
    }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>RESET PASSWORD</h1>
        <p style={{ opacity: 0.5, marginBottom: '2rem', fontSize: '0.9rem' }}>Enter your new password below</p>

        {success ? (
          <div style={{
            background: '#00ff0020', border: '1px solid #00ff00',
            padding: '20px', color: '#00ff88', textAlign: 'center'
          }}>
            ✅ Password changed successfully!
            <br />Redirecting to login...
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
              type="password" placeholder="New password"
              value={password} onChange={e => setPassword(e.target.value)}
              style={inputStyle} required
            />
            <input
              type="password" placeholder="Confirm new password"
              value={confirm} onChange={e => setConfirm(e.target.value)}
              style={inputStyle} required
            />
            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '14px', background: 'white', color: 'black',
              border: 'none', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.05em'
            }}>
              {loading ? 'UPDATING...' : 'UPDATE PASSWORD'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
