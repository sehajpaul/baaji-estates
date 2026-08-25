import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function PropertyDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [property, setProperty] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProperty()
  }, [id])

  const fetchProperty = async () => {
    const { data } = await supabase
      .from('properties')
      .select('*')
      .eq('id', id)
      .single()
    setProperty(data)
    setLoading(false)
  }

  if (loading) return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ opacity: 0.5 }}>Loading...</p>
    </div>
  )

  if (!property) return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ opacity: 0.5 }}>Property not found.</p>
    </div>
  )

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh' }}>
      {/* Image */}
      {property.image_url && (
        <div style={{ height: '500px', overflow: 'hidden' }}>
          <img src={property.image_url} alt={property.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      )}

      <div style={{ padding: '3rem 2rem', maxWidth: '900px', margin: '0 auto' }}>
        <button onClick={() => navigate(-1)} style={{
          background: 'none', border: '1px solid #333', color: 'white',
          padding: '8px 20px', marginBottom: '2rem', cursor: 'pointer', fontSize: '0.85rem'
        }}>← BACK</button>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.7rem', letterSpacing: '0.1em', opacity: 0.5, marginBottom: '0.5rem' }}>
              {property.type?.toUpperCase()} • {property.location}
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.5rem' }}>{property.title}</h1>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#4a9eff' }}>
              {property.price ? `₹${property.price}` : 'Price on Request'}
            </div>
          </div>
          <a href={`https://wa.me/918146847700?text=I'm interested in: ${property.title}`}
            target="_blank" rel="noreferrer" style={{
              background: '#25D366', color: 'white', padding: '14px 28px',
              fontWeight: 700, fontSize: '0.9rem', display: 'inline-block'
            }}>
            💬 WHATSAPP ENQUIRY
          </a>
        </div>

        <div style={{ borderTop: '1px solid #222', marginTop: '2rem', paddingTop: '2rem' }}>
          {/* Details Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            {property.address && (
              <div>
                <div style={{ fontSize: '0.7rem', opacity: 0.5, letterSpacing: '0.1em', marginBottom: '0.3rem' }}>ADDRESS</div>
                <div style={{ fontWeight: 500 }}>{property.address}</div>
              </div>
            )}
            {property.bedrooms && (
              <div>
                <div style={{ fontSize: '0.7rem', opacity: 0.5, letterSpacing: '0.1em', marginBottom: '0.3rem' }}>BEDROOMS</div>
                <div style={{ fontWeight: 500 }}>{property.bedrooms}</div>
              </div>
            )}
            {property.sqft && (
              <div>
                <div style={{ fontSize: '0.7rem', opacity: 0.5, letterSpacing: '0.1em', marginBottom: '0.3rem' }}>AREA</div>
                <div style={{ fontWeight: 500 }}>{property.sqft} sqft</div>
              </div>
            )}
            {property.phone && (
              <div>
                <div style={{ fontSize: '0.7rem', opacity: 0.5, letterSpacing: '0.1em', marginBottom: '0.3rem' }}>CONTACT</div>
                <div style={{ fontWeight: 500 }}>{property.phone}</div>
              </div>
            )}
          </div>

          {/* Description */}
          {property.description && (
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ fontSize: '0.7rem', opacity: 0.5, letterSpacing: '0.1em', marginBottom: '0.8rem' }}>DESCRIPTION</div>
              <p style={{ opacity: 0.8, lineHeight: 1.8 }}>{property.description}</p>
            </div>
          )}

          {/* Video */}
          {property.video_url && (
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ fontSize: '0.7rem', opacity: 0.5, letterSpacing: '0.1em', marginBottom: '0.8rem' }}>PROPERTY VIDEO</div>
              <video controls style={{ width: '100%', maxHeight: '500px', background: '#000' }}>
                <source src={property.video_url} type="video/mp4" />
              </video>
            </div>
          )}
        </div>

        {/* Contact Numbers */}
        <div style={{ borderTop: '1px solid #222', paddingTop: '2rem' }}>
          <div style={{ fontSize: '0.7rem', opacity: 0.5, letterSpacing: '0.1em', marginBottom: '1rem' }}>CONTACT BAAJI ESTATES</div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {['8146847700', '8054669065', '9780702089'].map(num => (
              <a key={num} href={`tel:${num}`} style={{
                border: '1px solid #333', padding: '10px 20px',
                fontWeight: 600, fontSize: '0.9rem'
              }}>📞 {num}</a>
            ))}
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a href="https://wa.me/918146847700" target="_blank" rel="noreferrer" style={{
        position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 999,
        background: '#25D366', borderRadius: '50%', width: '60px', height: '60px',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  )
}
