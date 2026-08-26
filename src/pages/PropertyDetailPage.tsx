import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase, ADMIN_EMAIL } from '../lib/supabase'

export default function PropertyDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [property, setProperty] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAdmin(session?.user?.email === ADMIN_EMAIL)
    })
    fetchProperty()
  }, [id])

  const fetchProperty = async () => {
    const { data } = await supabase.from('properties').select('*').eq('id', id).single()
    setProperty(data)
    setLoading(false)
  }

  if (loading) return <div style={{ paddingTop: '70px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ opacity: 0.5 }}>Loading...</p></div>
  if (!property) return <div style={{ paddingTop: '70px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ opacity: 0.5 }}>Property not found.</p></div>

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', background: '#0a1628' }}>
      {property.image_url && (
        <div style={{ height: '450px', overflow: 'hidden' }}>
          <img src={property.image_url} alt={property.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      )}

      <div style={{ padding: '3rem', maxWidth: '900px', margin: '0 auto' }}>
        <button onClick={() => navigate(-1)} style={{
          background: 'none', border: '1px solid #1a2f4e', color: 'white',
          padding: '8px 20px', marginBottom: '2rem', cursor: 'pointer', fontSize: '0.82rem'
        }}>← BACK</button>

        {property.featured && (
          <span style={{ background: '#1a56db', color: 'white', fontSize: '0.7rem', padding: '4px 12px', fontWeight: 700, display: 'inline-block', marginBottom: '1rem' }}>⭐ FEATURED</span>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.7rem', letterSpacing: '0.1em', opacity: 0.5, marginBottom: '0.5rem' }}>
              {property.type?.toUpperCase()} • {property.location}
            </div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '0.5rem' }}>{property.title}</h1>
            <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#1a56db' }}>
              {property.price ? `₹${property.price}` : 'Price on Request'}
            </div>
          </div>
          <a href={`https://wa.me/918146847700?text=I'm interested in: ${property.title}`}
            target="_blank" rel="noreferrer" style={{
              background: '#25D366', color: 'white', padding: '14px 28px',
              fontWeight: 700, fontSize: '0.9rem', display: 'inline-block'
            }}>💬 WHATSAPP ENQUIRY</a>
        </div>

        <div style={{ borderTop: '1px solid #1a2f4e', marginTop: '2rem', paddingTop: '2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            {[
              { label: 'TYPE', value: property.type },
              { label: 'LOCATION', value: property.location },
              { label: 'ADDRESS', value: property.address },
              { label: 'SIZE', value: property.sqft ? `${property.sqft} ${property.size_unit || 'sq ft'}` : null },
              { label: 'BEDROOMS', value: property.bedrooms },
              { label: 'BATHROOMS', value: property.bathrooms },
              { label: 'FLOORS', value: property.floors },
              { label: 'LISTING TYPE', value: property.listing_type },
              { label: 'COUNTRY', value: property.country },
            ].filter(item => item.value).map((item, i) => (
              <div key={i}>
                <div style={{ fontSize: '0.68rem', opacity: 0.5, letterSpacing: '0.1em', marginBottom: '0.3rem' }}>{item.label}</div>
                <div style={{ fontWeight: 500 }}>{item.value}</div>
              </div>
            ))}
          </div>

          {property.description && (
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ fontSize: '0.68rem', opacity: 0.5, letterSpacing: '0.1em', marginBottom: '0.8rem' }}>DESCRIPTION</div>
              <p style={{ opacity: 0.8, lineHeight: 1.8 }}>{property.description}</p>
            </div>
          )}

          {isAdmin && property.phone && (
            <div style={{ background: '#0d1f3c', border: '1px solid #1a2f4e', padding: '1rem 1.5rem', marginBottom: '2rem' }}>
              <div style={{ fontSize: '0.68rem', opacity: 0.5, letterSpacing: '0.1em', marginBottom: '0.4rem' }}>LISTER PHONE (ADMIN ONLY)</div>
              <div style={{ fontWeight: 700, color: '#4a9eff' }}>📞 {property.phone}</div>
            </div>
          )}

          {property.video_url && (
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ fontSize: '0.68rem', opacity: 0.5, letterSpacing: '0.1em', marginBottom: '0.8rem' }}>PROPERTY VIDEO</div>
              <video controls style={{ width: '100%', maxHeight: '450px', background: '#000' }}>
                <source src={property.video_url} type="video/mp4" />
              </video>
            </div>
          )}
        </div>

        <div style={{ borderTop: '1px solid #1a2f4e', paddingTop: '2rem' }}>
          <div style={{ fontSize: '0.68rem', opacity: 0.5, letterSpacing: '0.1em', marginBottom: '1rem' }}>CONTACT BAAJI ESTATES</div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {['8146847700', '8054669065', '9780702089'].map(num => (
              <a key={num} href={`tel:${num}`} style={{
                border: '1px solid #1a2f4e', padding: '10px 20px',
                fontWeight: 600, fontSize: '0.88rem', background: '#0d1f3c'
              }}>📞 {num}</a>
            ))}
          </div>
        </div>
      </div>

      <a href="https://wa.me/918146847700" target="_blank" rel="noreferrer" style={{
        position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 999,
        background: '#25D366', borderRadius: '50%', width: '58px', height: '58px',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  )
}
