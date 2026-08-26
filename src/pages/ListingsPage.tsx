import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const categoryMap: Record<string, string> = {
  'house': 'House',
  'residential-plot': 'Residential Plot',
  'commercial-plot': 'Commercial Plot',
  'industrial-plot': 'Industrial Plot',
  'agricultural-land': 'Agricultural Land',
  'rental': 'Rental',
}

export default function ListingsPage() {
  const { category } = useParams()
  const [properties, setProperties] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchProperties() }, [category])

  const fetchProperties = async () => {
    setLoading(true)
    let query = supabase.from('properties').select('*').eq('status', 'published')
    if (category && categoryMap[category]) {
      query = query.eq('type', categoryMap[category])
    }
    const { data } = await query.order('created_at', { ascending: false })
    setProperties(data || [])
    setLoading(false)
  }

  const title = category ? categoryMap[category] || 'All Listings' : 'All Listings'

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', padding: '90px 3rem 4rem', background: '#0a1628' }}>
      <h1 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '0.5rem' }}>{title.toUpperCase()}</h1>
      <p style={{ opacity: 0.5, marginBottom: '2.5rem' }}>{properties.length} properties available</p>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        <Link to="/listings" style={{
          padding: '8px 18px', border: '1px solid',
          borderColor: !category ? '#1a56db' : '#1a2f4e',
          background: !category ? '#1a56db' : 'transparent',
          fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.05em'
        }}>ALL</Link>
        {Object.entries(categoryMap).map(([key, val]) => (
          <Link key={key} to={`/listings/${key}`} style={{
            padding: '8px 18px', border: '1px solid',
            borderColor: category === key ? '#1a56db' : '#1a2f4e',
            background: category === key ? '#1a56db' : 'transparent',
            fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.05em'
          }}>{val.toUpperCase()}</Link>
        ))}
      </div>

      {loading ? (
        <p style={{ opacity: 0.5 }}>Loading properties...</p>
      ) : properties.length === 0 ? (
        <p style={{ opacity: 0.5, textAlign: 'center', marginTop: '4rem' }}>No properties found.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {properties.map(p => (
            <Link to={`/property/${p.id}`} key={p.id} style={{ border: '1px solid #1a2f4e', display: 'block' }}>
              <div style={{ height: '200px', background: '#0d1f3c', overflow: 'hidden' }}>
                {p.image_url
                  ? <img src={p.image_url} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.3 }}>NO IMAGE</div>}
              </div>
              <div style={{ padding: '1.2rem', background: '#0d1f3c' }}>
                {p.featured && <span style={{ background: '#1a56db', color: 'white', fontSize: '0.65rem', padding: '2px 8px', fontWeight: 700, marginBottom: '6px', display: 'inline-block' }}>⭐ FEATURED</span>}
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.1em', opacity: 0.5, marginBottom: '0.4rem', marginTop: '4px' }}>
                  {p.type?.toUpperCase()} • {p.location}
                </div>
                <h3 style={{ fontWeight: 700, fontSize: '0.92rem', lineHeight: 1.4, marginBottom: '0.5rem' }}>{p.title}</h3>
                <div style={{ fontWeight: 700, color: '#1a56db' }}>{p.price ? `₹${p.price}` : 'Price on Request'}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
