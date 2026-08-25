import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function ListingsPage() {
  const [properties, setProperties] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchProperties()
  }, [])

  const fetchProperties = async () => {
    const { data } = await supabase
      .from('properties')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
    setProperties(data || [])
    setLoading(false)
  }

  const types = ['all', 'Residential', 'Commercial', 'Industrial', 'Plot', 'Rental']

  const filtered = filter === 'all'
    ? properties
    : properties.filter(p => p.type?.toLowerCase().includes(filter.toLowerCase()))

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', padding: '90px 2rem 4rem' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '0.5rem' }}>ALL LISTINGS</h1>
      <p style={{ opacity: 0.5, marginBottom: '2rem' }}>{properties.length} properties available</p>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {types.map(type => (
          <button key={type} onClick={() => setFilter(type)} style={{
            padding: '8px 20px', border: '1px solid',
            borderColor: filter === type ? 'white' : '#444',
            background: filter === type ? 'white' : 'transparent',
            color: filter === type ? 'black' : 'white',
            fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.05em', cursor: 'pointer'
          }}>
            {type.toUpperCase()}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ opacity: 0.5 }}>Loading properties...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {filtered.map(property => (
            <Link to={`/property/${property.id}`} key={property.id} style={{
              border: '1px solid #222', display: 'block', transition: 'border-color 0.2s'
            }}>
              <div style={{
                height: '200px', background: '#111', overflow: 'hidden'
              }}>
                {property.image_url ? (
                  <img src={property.image_url} alt={property.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.3 }}>
                    NO IMAGE
                  </div>
                )}
              </div>
              <div style={{ padding: '1.2rem' }}>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.1em', opacity: 0.5, marginBottom: '0.5rem' }}>
                  {property.type?.toUpperCase()} • {property.location}
                </div>
                <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', fontSize: '0.95rem', lineHeight: 1.4 }}>
                  {property.title}
                </h3>
                <div style={{ fontWeight: 700, color: '#4a9eff' }}>
                  {property.price ? `₹${property.price}` : 'Price on Request'}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <p style={{ opacity: 0.5, textAlign: 'center', marginTop: '4rem' }}>No properties found.</p>
      )}
    </div>
  )
}
