import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Navbar() {
  const [user, setUser] = useState<any>(null)
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })
    supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: 'rgba(10,10,20,0.95)', backdropFilter: 'blur(10px)',
      borderBottom: '1px solid #222', padding: '0 2rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: '70px'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M18 4L32 16V32H24V22H12V32H4V16L18 4Z" fill="white"/>
          <rect x="15" y="8" width="2" height="10" fill="#0a0a14"/>
          <rect x="19" y="8" width="2" height="10" fill="#0a0a14"/>
        </svg>
        <span style={{ fontWeight: 800, fontSize: '1.1rem', letterSpacing: '0.05em' }}>BAAJI ESTATES</span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <Link to="/listings" style={{ fontSize: '0.85rem', letterSpacing: '0.08em', opacity: 0.8 }}>LISTINGS</Link>
        <Link to="/contact" style={{ fontSize: '0.85rem', letterSpacing: '0.08em', opacity: 0.8 }}>CONTACT</Link>
        <Link to="/list-property" style={{
          border: '1px solid white', padding: '8px 20px',
          fontSize: '0.8rem', letterSpacing: '0.08em', fontWeight: 600
        }}>LIST PROPERTY</Link>
        {user ? (
          <button onClick={handleSignOut} style={{
            background: 'white', color: 'black', border: 'none',
            padding: '8px 20px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer'
          }}>SIGN OUT</button>
        ) : (
          <Link to="/login" style={{
            background: 'white', color: 'black',
            padding: '8px 20px', fontSize: '0.8rem', fontWeight: 600
          }}>LOGIN</Link>
        )}
      </div>
    </nav>
  )
}
