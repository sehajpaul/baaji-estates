import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { supabase, ADMIN_EMAIL } from '../lib/supabase'

const links = [
  { label: 'HOME', path: '/' },
  { label: 'LISTINGS', path: '/listings' },
  { label: 'RENTALS', path: '/listings/rental' },
  { label: 'SERVICES', path: '/#services' },
  { label: 'CONTACT', path: '/contact' },
]

export default function Navbar() {
  const [user, setUser] = useState<any>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setIsAdmin(session?.user?.email === ADMIN_EMAIL)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setIsAdmin(session?.user?.email === ADMIN_EMAIL)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight - 90)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [location.pathname])

  const isHome = location.pathname === '/'
  // Home page: transparent over the office hero, white once you scroll past it.
  // Other pages: solid dark navy.
  const lightPage = location.pathname.startsWith('/listings')
  const light = (isHome && scrolled) || lightPage
  const transparent = isHome && !scrolled

  const textColor = light ? '#0a1628' : '#ffffff'
  const bg = transparent ? 'rgba(10,22,40,0)' : light ? 'rgba(255,255,255,0.98)' : 'rgba(10,22,40,0.97)'
  const border = transparent ? '1px solid transparent' : light ? '1px solid #e3e8f0' : '1px solid #1a2f4e'

  const isActive = (path: string) => {
    if (path === '/') return isHome
    if (path === '/#services') return false
    if (path === '/listings') return location.pathname === '/listings' || (location.pathname.startsWith('/listings/') && !location.pathname.startsWith('/listings/rental'))
    return location.pathname.startsWith(path)
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  const goTo = (e: React.MouseEvent, path: string) => {
    if (path !== '/#services') return
    e.preventDefault()
    if (isHome) {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/#services')
    }
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: bg, backdropFilter: transparent ? 'none' : 'blur(10px)',
      borderBottom: border, padding: '0 2rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: '70px', transition: 'background 0.4s, border-color 0.4s',
      color: textColor
    }}>
      <Link to="/" style={{ flexShrink: 0 }}>
        <img src={light ? '/logo-dark.png' : '/logo.png'} alt="Baaji Estates" style={{ height: '46px', objectFit: 'contain' }} />
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2.6rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {links.map(l => (
          <Link key={l.label} to={l.path} onClick={e => goTo(e, l.path)} style={{
            fontSize: '0.82rem', letterSpacing: '0.18em',
            fontWeight: isActive(l.path) ? 700 : 400,
            opacity: isActive(l.path) ? 1 : 0.75,
            paddingBottom: '6px',
            borderBottom: isActive(l.path) ? `2px solid ${textColor}` : '2px solid transparent'
          }}>{l.label}</Link>
        ))}
        {isAdmin && <Link to="/admin" style={{ fontSize: '0.82rem', color: light ? '#1a56db' : '#4a9eff', fontWeight: 700, letterSpacing: '0.1em' }}>ADMIN ⚙️</Link>}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Link to="/list-property" style={{
          border: `1px solid ${textColor}`, padding: '10px 20px',
          fontSize: '0.78rem', letterSpacing: '0.12em', fontWeight: 700
        }}>LIST PROPERTY</Link>
        {user ? (
          <button onClick={handleSignOut} style={{
            background: 'transparent', color: textColor, border: `1px solid ${light ? '#c9d2e0' : 'rgba(255,255,255,0.35)'}`,
            padding: '10px 20px', fontSize: '0.78rem', letterSpacing: '0.12em', fontWeight: 600
          }}>SIGN OUT</button>
        ) : (
          <Link to="/login" style={{
            border: `1px solid ${light ? '#c9d2e0' : 'rgba(255,255,255,0.35)'}`, color: textColor,
            padding: '10px 20px', fontSize: '0.78rem', letterSpacing: '0.12em', fontWeight: 500
          }}>LOGIN</Link>
        )}
      </div>
    </nav>
  )
}
