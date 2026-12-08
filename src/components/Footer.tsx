import { Link } from 'react-router-dom'

const buySell = [
  { label: 'Houses For Sale', path: '/listings/house' },
  { label: 'Houses For Rent', path: '/listings/rental' },
  { label: 'Flats', path: '/listings' },
  { label: 'Farmhouses', path: '/listings' },
  { label: 'Residential Plots', path: '/listings/residential-plot' },
  { label: 'Commercial Plots', path: '/listings/commercial-plot' },
  { label: 'Industrial Plots', path: '/listings/industrial-plot' },
  { label: 'Agricultural Land', path: '/listings/agricultural-land' },
  { label: 'Commercial Buildings', path: '/listings' },
  { label: 'Industrial Buildings', path: '/listings' },
  { label: 'Abroad Properties', path: '/abroad' },
]

const rent = [
  { label: 'Residential', path: '/listings/rental' },
  { label: 'Commercial', path: '/listings/rental' },
  { label: 'Industrial', path: '/listings/rental' },
]

const services = [
  { label: 'Our Services', path: '/#services' },
  { label: 'Contact Us', path: '/contact' },
  { label: 'List Property', path: '/list-property' },
]

const team = [
  { name: 'Mr. Harbans Singh', role: 'RETD Tehsildar', phone: '81468 47700' },
  { name: 'Mr. Sehaj Paul', role: 'Managing Director', phone: '80546 69065' },
  { name: 'Mr. Aryan Paul', role: 'Managing Director', phone: '97807 02089' },
]

const heading: React.CSSProperties = {
  fontSize: '0.78rem', letterSpacing: '0.35em', color: 'rgba(255,255,255,0.45)', marginBottom: '2rem'
}
const link: React.CSSProperties = {
  display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '1.02rem', marginBottom: '1.15rem'
}

export default function Footer() {
  const goServices = (e: React.MouseEvent, path: string) => {
    if (path !== '/#services') return
    if (window.location.pathname === '/') {
      e.preventDefault()
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer style={{ background: '#0b1426', color: 'white', padding: '5rem 5.5rem 4rem' }}>
      <div style={{
        display: 'grid', gridTemplateColumns: 'minmax(260px, 1.2fr) 1fr 1fr 1fr', gap: '3rem',
        maxWidth: '1500px', margin: '0 auto'
      }}>
        <div>
          <img src="/logo.png" alt="Baaji Estates" style={{ height: '56px', objectFit: 'contain', marginBottom: '1.5rem' }} />
          <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontSize: '1.02rem', maxWidth: '320px' }}>
            Trusted real estate experts — buy, sell and rent with confidence.
          </p>
        </div>

        <div>
          <div style={heading}>BUY / SELL</div>
          {buySell.map(l => <Link key={l.label} to={l.path} style={link}>{l.label}</Link>)}
        </div>

        <div>
          <div style={heading}>RENT</div>
          {rent.map(l => <Link key={l.label} to={l.path} style={link}>{l.label}</Link>)}
          <div style={{ ...heading, marginTop: '3rem' }}>SERVICES</div>
          {services.map(l => (
            <Link key={l.label} to={l.path} onClick={e => goServices(e, l.path)} style={link}>{l.label}</Link>
          ))}
        </div>

        <div>
          <div style={heading}>OUR TEAM</div>
          {team.map(m => (
            <div key={m.name} style={{ marginBottom: '1.9rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{m.name}</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', margin: '4px 0 6px' }}>{m.role}</div>
              <a href={`tel:+91${m.phone.replace(/\s/g, '')}`} style={{
                fontFamily: 'Georgia, "Times New Roman", serif', color: 'rgba(255,255,255,0.85)', fontSize: '1.15rem', letterSpacing: '0.04em'
              }}>{m.phone}</a>
            </div>
          ))}
          <a href="mailto:baajiestates@gmail.com" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.02rem', display: 'block', marginTop: '2.2rem' }}>
            baajiestates@gmail.com
          </a>
        </div>
      </div>
    </footer>
  )
}
