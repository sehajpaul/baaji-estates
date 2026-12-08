import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Footer from '../components/Footer'

// slug -> property types stored in the database
const categories: { slug: string; title: string; desc: string; types: string[] }[] = [
  { slug: 'house', title: 'Houses', desc: 'Residential houses for sale and rent.', types: ['House'] },
  { slug: 'flat', title: 'Flats', desc: 'Apartments and flats in prime locations.', types: ['Flat'] },
  { slug: 'farmhouse', title: 'Farmhouses', desc: 'Farmhouses and rural retreats.', types: ['Farmhouse'] },
  { slug: 'residential-plot', title: 'Residential Plots', desc: 'Plots for building your dream home.', types: ['Residential Plot'] },
  { slug: 'commercial-plot', title: 'Commercial Plots', desc: 'Prime commercial plots for business.', types: ['Commercial Plot'] },
  { slug: 'industrial-plot', title: 'Industrial Plots', desc: 'Industrial plots in key zones.', types: ['Industrial Plot'] },
  { slug: 'agricultural-land', title: 'Agricultural Land', desc: 'Farmland, R-Zone and mixed land use.', types: ['Agricultural Land'] },
  { slug: 'commercial-building', title: 'Commercial Buildings', desc: 'Shops, offices and showrooms.', types: ['Commercial Building'] },
  { slug: 'industrial-building', title: 'Industrial Buildings', desc: 'Factories, warehouses and industrial units.', types: ['Industrial Building'] },
]

const rentalTypes = ['Commercial Rental', 'Industrial Rental', 'Rental Property']

const navy = '#0a1628'
const border = '#dde3ee'

export default function ListingsPage() {
  const { category } = useParams()
  const current = categories.find(c => c.slug === category)
  const isRental = category === 'rental'
  const isList = !!current || isRental

  const [properties, setProperties] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!isList) return
    setLoading(true)
    const types = isRental ? rentalTypes : current!.types
    supabase.from('properties').select('*')
      .eq('status', 'published').in('type', types)
      .order('created_at', { ascending: false })
      .then(({ data }) => { setProperties(data || []); setLoading(false) })
  }, [category])

  const page: React.CSSProperties = { background: '#f4f6fb', color: navy, minHeight: '100vh', paddingTop: '70px' }
  const wrap: React.CSSProperties = { padding: '4.5rem 3.5rem 4rem', maxWidth: '1500px', margin: '0 auto' }

  // ---------- Category page: list of properties ----------
  if (isList) {
    const title = isRental ? 'Rental Properties' : current!.title
    return (
      <div>
        <div style={page}>
          <div style={wrap}>
            <Link to="/listings" style={{ fontSize: '0.78rem', letterSpacing: '0.25em', color: '#6b7a90', fontWeight: 600 }}>← ALL CATEGORIES</Link>
            <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', fontWeight: 900, margin: '1.2rem 0 0.6rem', lineHeight: 1.05 }}>{title.toUpperCase()}</h1>
            <p style={{ color: '#4a5568', marginBottom: '2.5rem' }}>
              {loading ? 'Loading…' : `${properties.length} ${properties.length === 1 ? 'property' : 'properties'} available`}
            </p>

            {!loading && properties.length === 0 ? (
              <div style={{ background: 'white', border: `1px solid ${border}`, padding: '3rem', textAlign: 'center', color: '#4a5568' }}>
                No properties listed here yet. <Link to="/list-property" style={{ fontWeight: 700, color: navy, textDecoration: 'underline' }}>List yours</Link> or check back soon.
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

  // ---------- Hub: all categories ----------
  const cells = [...categories, { slug: 'abroad', title: 'Abroad Properties', desc: 'International properties in UAE, Canada, UK, Australia and more.', types: [] as string[] }]

  return (
    <div>
      <div style={page}>
        <div style={wrap}>
          <p style={{ letterSpacing: '0.4em', fontSize: '0.8rem', color: '#6b7a90', marginBottom: '1rem' }}>BROWSE</p>
          <h1 style={{ fontSize: 'clamp(2.6rem, 7vw, 5rem)', fontWeight: 900, lineHeight: 1, marginBottom: '1.4rem' }}>PROPERTY LISTINGS</h1>
          <p style={{ color: '#4a5568', maxWidth: '620px', lineHeight: 1.8, marginBottom: '3rem' }}>
            Choose a category to explore. Every listing is reviewed and approved by our team before it goes live.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(380px, 1fr))`, borderTop: `1px solid ${navy}`, borderLeft: `1px solid ${navy}`, background: 'transparent' }}>
            {cells.map((c) => (
              <Link key={c.slug} to={c.slug === 'abroad' ? '/abroad' : `/listings/${c.slug}`} style={{
                background: 'white', padding: '2.6rem 3rem', borderRight: `1px solid ${navy}`, borderBottom: `1px solid ${navy}`, display: 'block'
              }}>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: '0.9rem' }}>{c.title.toUpperCase()}</h2>
                <p style={{ color: '#4a5568', lineHeight: 1.7, marginBottom: '1.5rem' }}>{c.desc}</p>
                <span style={{ fontSize: '0.78rem', letterSpacing: '0.3em', fontWeight: 700, color: '#4a5568' }}>BROWSE →</span>
              </Link>
            ))}
          </div>

          <div style={{
            marginTop: '3rem', border: `1px solid ${border}`, background: '#f8f9fc', padding: '2rem 2.5rem',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap'
          }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.4rem' }}>LOOKING TO RENT?</div>
              <div style={{ color: '#6b7a90', fontSize: '0.92rem' }}>Browse our rental listings by category.</div>
            </div>
            <Link to="/listings/rental" style={{
              border: `1px solid ${border}`, background: 'white', padding: '16px 40px',
              fontWeight: 800, letterSpacing: '0.25em', fontSize: '0.82rem'
            }}>VIEW RENTALS</Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
