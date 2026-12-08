import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Footer from '../components/Footer'

const categories = [
  { label: 'Houses', path: '/listings/house', icon: '🏠' },
  { label: 'Residential Plots', path: '/listings/residential-plot', icon: '📐' },
  { label: 'Commercial Plots', path: '/listings/commercial-plot', icon: '🏢' },
  { label: 'Industrial Plots', path: '/listings/industrial-plot', icon: '🏭' },
  { label: 'Agricultural Land', path: '/listings/agricultural-land', icon: '🌾' },
  { label: 'Rental Properties', path: '/listings/rental', icon: '🔑' },
  { label: 'Abroad Properties', path: '/abroad', icon: '✈️' },
]

const services = [
  { icon: '🏠', title: 'BUY A PROPERTY', text: 'Browse our curated selection of verified residential properties. Every listing is reviewed and fairly priced by our expert team before it goes live.', cta: 'BROWSE LISTINGS', path: '/listings' },
  { icon: '🏷️', title: 'SELL YOUR PROPERTY', text: 'Submit your property to us. We review it, verify the asking price, and list it for you. Reach thousands of serious buyers through our platform.', cta: 'GET IN TOUCH', path: '/contact' },
  { icon: '🔑', title: 'RENT A PROPERTY', text: 'Find commercial and industrial rental properties across Punjab. We connect owners and tenants with transparent terms and verified listings.', cta: 'VIEW RENTALS', path: '/listings/rental' },
  { icon: '📈', title: 'PROPERTY INVESTMENT', text: 'Looking to invest? We guide you towards plots and projects in growing areas, so your money works for you with honest, expert advice.', cta: 'ENQUIRE NOW', path: '/contact' },
]

export default function HomePage() {
  const [featured, setFeatured] = useState<any[]>([])

  useEffect(() => {
    supabase.from('properties')
      .select('*')
      .eq('status', 'published')
      .eq('featured', true)
      .limit(6)
      .then(({ data }) => setFeatured(data || []))
  }, [])

  useEffect(() => {
    if (window.location.hash === '#services') {
      setTimeout(() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }), 100)
    }
  }, [])

  return (
    <div>
      {/* Hero — office background */}
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        position: 'relative', overflow: 'hidden', background: 'rgb(10,22,40)'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(/office.jpg)',
          backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat',
          filter: 'brightness(1.15) contrast(1.05) saturate(1.1)'
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(10,22,40,0.55)' }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.7) 45%, rgba(10,22,40,0.25) 100%)'
        }} />

        <div style={{ position: 'relative', zIndex: 1, padding: '90px 4rem 4rem', maxWidth: '850px' }}>
          <p style={{ letterSpacing: '0.35em', fontSize: '0.8rem', marginBottom: '1.6rem', color: 'rgba(255,255,255,0.6)' }}>
            BAAJI ESTATES — TRUSTED PROPERTY EXPERTS
          </p>
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)', fontWeight: 900, lineHeight: 1.02, marginBottom: '2rem' }}>
            FIND YOUR<br />
            <span style={{ color: 'transparent', WebkitTextStroke: '2px #5b9bd5' }}>DREAM</span><br />
            PROPERTY
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.8)', maxWidth: '560px', lineHeight: 1.8, marginBottom: '3rem' }}>
            We connect buyers, sellers and renters with the right properties — every listing personally verified and approved by our expert team.
          </p>
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <Link to="/listings" style={{
              border: '2px solid white', padding: '16px 40px',
              fontWeight: 700, letterSpacing: '0.25em', fontSize: '0.85rem',
              background: 'transparent', color: 'white'
            }}>BROWSE LISTINGS →</Link>
            <Link to="/list-property" style={{
              letterSpacing: '0.2em', fontSize: '0.85rem',
              alignSelf: 'center', color: 'rgba(255,255,255,0.75)'
            }}>LIST YOUR PROPERTY →</Link>
          </div>
        </div>

        <div style={{
          position: 'absolute', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)',
          textAlign: 'center', zIndex: 1, color: 'rgba(255,255,255,0.5)', fontSize: '0.7rem', letterSpacing: '0.3em'
        }}>
          SCROLL
          <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.4)', margin: '8px auto 0' }} />
        </div>
      </div>

      {/* Services — light section */}
      <div id="services" style={{ background: '#f4f6fb', color: '#0a1628', padding: '5rem 4rem', scrollMarginTop: '70px' }}>
        <p style={{ letterSpacing: '0.35em', fontSize: '0.78rem', color: '#6b7a90', marginBottom: '1rem' }}>WHAT WE DO</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '2rem', flexWrap: 'wrap', marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: 'clamp(2.4rem, 6vw, 4.5rem)', fontWeight: 900, lineHeight: 1 }}>OUR SERVICES</h2>
          <p style={{ maxWidth: '440px', color: '#4a5568', lineHeight: 1.8, fontSize: '0.98rem' }}>
            A full-service real estate agency — helping you buy, sell, rent and invest with honesty and expertise at every step.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(480px, 1fr))', borderTop: '1px solid #dde3ee', borderLeft: '1px solid #dde3ee' }}>
          {services.map(sv => (
            <div key={sv.title} style={{
              position: 'relative', padding: '3rem', borderRight: '1px solid #dde3ee', borderBottom: '1px solid #dde3ee',
              background: '#f4f6fb'
            }}>
              <div style={{
                position: 'absolute', top: 0, right: 0, width: 0, height: 0,
                borderTop: '36px solid #0a1628', borderLeft: '36px solid transparent'
              }} />
              <div style={{ fontSize: '2.2rem', marginBottom: '2.5rem', opacity: 0.7 }}>{sv.icon}</div>
              <h3 style={{ fontSize: '1.7rem', fontWeight: 800, marginBottom: '1.2rem' }}>{sv.title}</h3>
              <p style={{ color: '#4a5568', lineHeight: 1.8, marginBottom: '2rem', fontSize: '0.98rem' }}>{sv.text}</p>
              <Link to={sv.path} style={{ letterSpacing: '0.25em', fontSize: '0.78rem', fontWeight: 700, color: '#4a5568' }}>{sv.cta} →</Link>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div style={{ background: '#112240', borderTop: '1px solid #1e3a5f', borderBottom: '1px solid #1e3a5f', padding: '3rem 4rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '2rem', letterSpacing: '0.05em' }}>BROWSE BY CATEGORY</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem' }}>
          {categories.map(cat => (
            <Link key={cat.path} to={cat.path} style={{
              background: '#0d1b2a', border: '1px solid #1e3a5f',
              padding: '1.5rem 1rem', textAlign: 'center',
              transition: 'border-color 0.2s, background 0.2s'
            }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{cat.icon}</div>
              <div style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.05em', opacity: 0.85 }}>{cat.label}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Properties */}
      {featured.length > 0 && (
        <div style={{ padding: '4rem', background: '#0d1b2a' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '2rem' }}>⭐ FEATURED PROPERTIES</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {featured.map(p => (
              <Link key={p.id} to={`/property/${p.id}`} style={{ border: '1px solid #1e3a5f', display: 'block' }}>
                <div style={{ height: '200px', background: '#112240', overflow: 'hidden' }}>
                  {p.image_url
                    ? <img src={p.image_url} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.3 }}>NO IMAGE</div>}
                </div>
                <div style={{ padding: '1.2rem', background: '#112240' }}>
                  <div style={{ fontSize: '0.7rem', letterSpacing: '0.1em', opacity: 0.5, marginBottom: '0.4rem' }}>
                    {p.type?.toUpperCase()} • {p.location}
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: '0.92rem', lineHeight: 1.4, marginBottom: '0.5rem' }}>{p.title}</h3>
                  <div style={{ fontWeight: 700, color: '#1a56db' }}>{p.price ? `₹${p.price}` : 'Price on Request'}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', borderTop: '1px solid #1e3a5f', background: '#112240' }}>
        {[
          { num: '500+', label: 'PROPERTIES LISTED' },
          { num: '200+', label: 'HAPPY CLIENTS' },
          { num: '10+', label: 'YEARS EXPERIENCE' },
          { num: '5+', label: 'CITIES COVERED' }
        ].map((s, i) => (
          <div key={i} style={{ padding: '3rem 2rem', textAlign: 'center', borderRight: i < 3 ? '1px solid #1e3a5f' : 'none' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#1a56db' }}>{s.num}</div>
            <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', opacity: 0.5, marginTop: '0.5rem' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <Footer />

      {/* WhatsApp */}
      <a href="https://wa.me/918146847700" target="_blank" rel="noreferrer" style={{
        position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 999,
        background: '#25D366', borderRadius: '50%', width: '58px', height: '58px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 4px 20px rgba(37,211,102,0.4)'
      }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  )
}
