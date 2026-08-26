import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { supabase, ADMIN_EMAIL } from '../lib/supabase'

export default function Navbar() {
  const [user, setUser] = useState<any>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setIsAdmin(session?.user?.email === ADMIN_EMAIL)
    })
    supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setIsAdmin(session?.user?.email === ADMIN_EMAIL)
    })
  }, [])

  useEffect(() => { setDropdownOpen(false) }, [location])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: 'rgba(10,22,40,0.97)', backdropFilter: 'blur(10px)',
      borderBottom: '1px solid #1a2f4e', padding: '0 2rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: '70px'
    }}>
      <Link to="/">
        <img src="/logo.png" alt="Baaji Estates" style={{ height: '42px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.8rem' }}>
        <div style={{ position: 'relative' }}>
          <button onClick={() => setDropdownOpen(!dropdownOpen)} style={{
            fontSize: '0.82rem', letterSpacing: '0.08em', opacity: 0.8,
            background: 'none', border: 'none', color: 'white', cursor: 'pointer'
          }}>LISTINGS ▾</button>
          {dropdownOpen && (
            <div style={{
              position: 'absolute', top: '110%', left: 0, background: '#0d1f3c',
              border: '1px solid #1a2f4e', minWidth: '210px', zIndex: 100
            }}>
              {[
                { label: 'All Listings', path: '/listings' },
                { label: 'Houses', path: '/listings/house' },
                { label: 'Residential Plots', path: '/listings/residential-plot' },
                { label: 'Commercial Plots', path: '/listings/commercial-plot' },
                { label: 'Industrial Plots', path: '/listings/industrial-plot' },
                { label: 'Agricultural Land', path: '/listings/agricultural-land' },
                { label: 'Rental Properties', path: '/listings/rental' },
                { label: 'Abroad Properties', path: '/abroad' },
              ].map(item => (
                <Link key={item.path} to={item.path} style={{
                  display: 'block', padding: '11px 16px',
                  fontSize: '0.82rem', borderBottom: '1px solid #1a2f4e', opacity: 0.8
                }}>{item.label}</Link>
              ))}
            </div>
          )}
        </div>
        <Link to="/contact" style={{ fontSize: '0.82rem', letterSpacing: '0.08em', opacity: 0.8 }}>CONTACT</Link>
        {isAdmin && <Link to="/admin" style={{ fontSize: '0.82rem', color: '#4a9eff', fontWeight: 700 }}>ADMIN ⚙️</Link>}
        <Link to="/list-property" style={{
          border: '1px solid white', padding: '8px 18px',
          fontSize: '0.78rem', letterSpacing: '0.08em', fontWeight: 600
        }}>LIST PROPERTY</Link>
        {user ? (
          <button onClick={handleSignOut} style={{
            background: '#1a56db', color: 'white', border: 'none',
            padding: '8px 18px', fontSize: '0.78rem', fontWeight: 600
          }}>SIGN OUT</button>
        ) : (
          <Link to="/login" style={{
            background: 'white', color: 'black',
            padding: '8px 18px', fontSize: '0.78rem', fontWeight: 600
          }}>LOGIN</Link>
        )}
      </div>
    </nav>
  )
}
