import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function AbroadPage() {
  const [properties, setProperties] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('properties').select('*')
      .eq('status', 'published')
      .eq('type', 'Abroad Property')
      .order('created_at', { ascending: false })
      .then(({ data }) => { setProperties(data || []); setLoading(false) })
  }, [])

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', padding: '90px 3rem 4rem', background: '#0a1628' }}>
      <h1 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '0.5rem' }}>✈️ ABROAD PROPERTIES</h1>
      <p style={{ opacity: 0.5, marginBottom: '2.5rem' }}>{properties.length} international properties available</p>
      {loading ? <p style={{ opacity: 0.5 }}>Loading...</p> : properties.length === 0 ? (
        <p style={{ opacity: 0.5, textAlign: 'center', marginTop: '4rem' }}>No abroad properties listed yet.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {properties.map(p => (
            <Link to={`/property/${p.id}`} key={p.id} style={{ border: '1px solid #1a2f4e', display: 'block' }}>
              <div style={{ height: '200px', background: '#0d1f3c', overflow: 'hidden' }}>
                {p.image_url ? <img src={p.image_url} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.3 }}>NO IMAGE</div>}
              </div>
              <div style={{ padding: '1.2rem', background: '#0d1f3c' }}>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.1em', opacity: 0.5, marginBottom: '0.4rem' }}>
                  {p.country?.toUpperCase()} • {p.location}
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
