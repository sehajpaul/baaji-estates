import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Footer from '../components/Footer'

const rentals = [
  { slug: 'residential', title: 'Residential', desc: 'Houses and flats available for rent.', types: ['Residential Rental'] },
  { slug: 'commercial', title: 'Commercial', desc: 'Commercial plots and spaces for rent.', types: ['Commercial Rental'] },
  { slug: 'industrial', title: 'Industrial', desc: 'Industrial plots and buildings on rent.', types: ['Industrial Rental'] },
]

const navy = '#0a1628'
const border = '#dde3ee'

export default function RentalsPage() {
  const { type } = useParams()
  const current = rentals.find(r => r.slug === type)
  const [properties, setProperties] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!current) return
    setLoading(true)
    supabase.from('properties').select('*')
      .eq('status', 'published').in('type', current.types)
      .order('created_at', { ascending: false })
      .then(({ data }) => { setProperties(data || []); setLoading(false) })
  }, [type])

  const page: React.CSSProperties = { background: '#f4f6fb', color: navy, minHeight: '100vh', paddingTop: '70px' }
  const wrap: React.CSSProperties = { padding: '4.5rem 3.5rem 4rem', maxWidth: '1500px', margin: '0 auto' }
  const back = (to: string, label: string) => (
    <Link to={to} style={{ fontSize: '0.78rem', letterSpacing: '0.25em', color: '#6b7a90', fontWeight: 600 }}>{label}</Link>
  )

  // ---------- one rental category ----------
  if (current) {
    return (
      <div>
        <div style={page}>
          <div style={wrap}>
            {back('/rentals', '← ALL RENTALS')}
            <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', fontWeight: 900, margin: '1.2rem 0 0.6rem', lineHeight: 1.05 }}>
              {current.title.toUpperCase()} RENTALS
            </h1>
            <p style={{ color: '#4a5568', marginBottom: '2.5rem' }}>
              {loading ? 'Loading…' : `${properties.length} ${properties.length === 1 ? 'property' : 'properties'} available`}
            </p>
            {!loading && properties.length === 0 ? (
              <div style={{ background: 'white', border: `1px solid ${border}`, padding: '3rem', textAlign: 'center', color: '#4a5568' }}>
                No rental properties listed here yet. <Link to="/list-property" style={{ fontWeight: 700, color: navy, textDecoration: 'underline' }}>List yours</Link> or check back soon.
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {properties.map(p => (
                  <Link to={`/property/${p.id}`} key={p.id} style={{ background: 'white', border: `1px solid ${border}`, display: 'block' }}>
                    <div style={{ height: '210px', background: '#e8edf5', overflow: 'hidden' }}>
                      {p.image_url
                        ? <img src={p.image_url} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        : <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9aa7ba', letterSpacing: '0.2em', fontSize: '0.75rem' }}>NO IMAGE</div>}
                    </div>
                    <div style={{ padding: '1.3rem' }}>
                      {p.featured && <span style={{ background: navy, color: 'white', fontSize: '0.62rem', padding: '3px 9px', fontWeight: 700, letterSpacing: '0.1em', display: 'inline-block', marginBottom: '8px' }}>FEATURED</span>}
                      <div style={{ fontSize: '0.7rem', letterSpacing: '0.15em', color: '#6b7a90', marginBottom: '0.5rem' }}>
                        {p.type?.toUpperCase()}{p.location ? ` • ${p.location.toUpperCase()}` : ''}
                      </div>
                      <h3 style={{ fontWeight: 800, fontSize: '1.02rem', lineHeight: 1.4, marginBottom: '0.7rem' }}>{p.title}</h3>
                      <div style={{ fontWeight: 800, color: '#1a56db' }}>{p.price ? `₹${p.price}` : 'Price on Request'}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  // ---------- rentals hub ----------
  return (
    <div>
      <div style={page}>
        <div style={wrap}>
          {back('/listings', '← ALL LISTINGS')}
          <p style={{ letterSpacing: '0.4em', fontSize: '0.8rem', color: '#6b7a90', margin: '3rem 0 1rem' }}>FOR RENT</p>
          <h1 style={{ fontSize: 'clamp(2.6rem, 7vw, 5.5rem)', fontWeight: 900, lineHeight: 1, marginBottom: '1.6rem' }}>RENTAL PROPERTIES</h1>
          <p style={{ color: '#4a5568', maxWidth: '640px', lineHeight: 1.8, marginBottom: '3.5rem' }}>
            Rental listings across residential, commercial and industrial categories — all reviewed and approved by our team before they go live.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', borderTop: `1px solid ${navy}`, borderLeft: `1px solid ${navy}` }}>
            {rentals.map(r => (
              <Link key={r.slug} to={`/rentals/${r.slug}`} style={{
                background: 'white', padding: '2.8rem 3.2rem', borderRight: `1px solid ${navy}`, borderBottom: `1px solid ${navy}`, display: 'block'
              }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '1rem' }}>{r.title.toUpperCase()}</h2>
                <p style={{ color: '#4a5568', lineHeight: 1.7, marginBottom: '1.6rem' }}>{r.desc}</p>
                <span style={{ fontSize: '0.78rem', letterSpacing: '0.3em', fontWeight: 700, color: '#4a5568' }}>BROWSE →</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
