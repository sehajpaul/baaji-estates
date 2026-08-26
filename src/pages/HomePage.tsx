import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const categories = [
  { label: 'Houses', path: '/listings/house', icon: '🏠' },
  { label: 'Residential Plots', path: '/listings/residential-plot', icon: '📐' },
  { label: 'Commercial Plots', path: '/listings/commercial-plot', icon: '🏢' },
  { label: 'Industrial Plots', path: '/listings/industrial-plot', icon: '🏭' },
  { label: 'Agricultural Land', path: '/listings/agricultural-land', icon: '🌾' },
  { label: 'Rental Properties', path: '/listings/rental', icon: '🔑' },
  { label: 'Abroad Properties', path: '/abroad', icon: '✈️' },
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

  return (
    <div style={{ paddingTop: '70px' }}>
      {/* Hero */}
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        background: 'linear-gradient(rgba(10,22,40,0.85), rgba(10,22,40,0.85)), url(/office.jpg) center/cover no-repeat',
        padding: '0 4rem'
      }}>
        <div style={{ maxWidth: '700px' }}>
          <p style={{ letterSpacing: '0.15em', fontSize: '0.82rem', opacity: 0.6, marginBottom: '1.5rem' }}>
            BAAJI ESTATES — TRUSTED PROPERTY EXPERTS
          </p>
          <h1 style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', fontWeight: 900, lineHeight: 1.05, marginBottom: '2rem' }}>
            FIND YOUR<br />
            <span style={{ color: 'transparent', WebkitTextStroke: '2px #1a56db' }}>DREAM</span><br />
            PROPERTY
          </h1>
          <p style={{ fontSize: '1rem', opacity: 0.65, maxWidth: '480px', lineHeight: 1.75, marginBottom: '3rem' }}>
            We connect buyers, sellers and renters with the right properties — every listing personally verified and approved by our expert team.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <Link to="/listings" style={{
              border: '2px solid white', padding: '14px 36px',
              fontWeight: 700, letterSpacing: '0.1em', fontSize: '0.88rem'
            }}>BROWSE LISTINGS →</Link>
            <Link to="/list-property" style={{ opacity: 0.65, letterSpacing: '0.1em', fontSize: '0.88rem', alignSelf: 'center' }}>
              LIST YOUR PROPERTY →
            </Link>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div style={{ background: '#0d1f3c', borderTop: '1px solid #1a2f4e', borderBottom: '1px solid #1a2f4e', padding: '3rem 4rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem', letterSpacing: '0.05em' }}>BROWSE BY CATEGORY</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
          {categories.map(cat => (
            <Link key={cat.path} to={cat.path} style={{
              background: '#0a1628', border: '1px solid #1a2f4e',
              padding: '1.5rem 1rem', textAlign: 'center'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{cat.icon}</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.05em', opacity: 0.85 }}>{cat.label}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Properties */}
      {featured.length > 0 && (
        <div style={{ padding: '4rem', background: '#0a1628' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem' }}>⭐ FEATURED PROPERTIES</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {featured.map(p => (
              <Link key={p.id} to={`/property/${p.id}`} style={{ border: '1px solid #1a2f4e', display: 'block' }}>
                <div style={{ height: '200px', background: '#0d1f3c', overflow: 'hidden' }}>
                  {p.image_url
                    ? <img src={p.image_url} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.3 }}>NO IMAGE</div>}
                </div>
                <div style={{ padding: '1.2rem', background: '#0d1f3c' }}>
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
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', borderTop: '1px solid #1a2f4e', background: '#0d1f3c' }}>
        {[
          { num: '500+', label: 'PROPERTIES LISTED' },
          { num: '200+', label: 'HAPPY CLIENTS' },
          { num: '10+', label: 'YEARS EXPERIENCE' },
          { num: '5+', label: 'CITIES COVERED' }
        ].map((s, i) => (
          <div key={i} style={{ padding: '3rem 2rem', textAlign: 'center', borderRight: i < 3 ? '1px solid #1a2f4e' : 'none' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#1a56db' }}>{s.num}</div>
            <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', opacity: 0.5, marginTop: '0.5rem' }}>{s.label}</div>
          </div>
        ))}
      </div>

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
