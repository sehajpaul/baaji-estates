import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase, ADMIN_EMAIL } from '../lib/supabase'

export default function AdminPage() {
  const [properties, setProperties] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('pending')
  const [isAdmin, setIsAdmin] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user?.email !== ADMIN_EMAIL) {
        navigate('/')
      } else {
        setIsAdmin(true)
        fetchProperties()
      }
    })
  }, [])

  useEffect(() => { if (isAdmin) fetchProperties() }, [filter, isAdmin])

  const fetchProperties = async () => {
    setLoading(true)
    let query = supabase.from('properties').select('*').order('created_at', { ascending: false })
    if (filter === 'pending') query = query.eq('status', 'draft')
    else if (filter === 'published') query = query.eq('status', 'published')
    else if (filter === 'rejected') query = query.eq('status', 'rejected')
    const { data } = await query
    setProperties(data || [])
    setLoading(false)
  }

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('properties').update({ status }).eq('id', id)
    fetchProperties()
  }

  const toggleFeatured = async (id: string, featured: boolean) => {
    await supabase.from('properties').update({ featured: !featured }).eq('id', id)
    fetchProperties()
  }

  const deleteProperty = async (id: string) => {
    if (confirm('Delete this property?')) {
      await supabase.from('properties').delete().eq('id', id)
      fetchProperties()
    }
  }

  if (!isAdmin) return null

  const btn = (color: string): React.CSSProperties => ({
    padding: '6px 14px', border: 'none', background: color,
    color: 'white', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer'
  })

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', padding: '90px 2rem 4rem', background: '#0a1628' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.5rem' }}>⚙️ ADMIN DASHBOARD</h1>
      <p style={{ opacity: 0.5, marginBottom: '2rem' }}>Manage all property listings</p>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {['pending', 'published', 'rejected', 'all'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '8px 20px', border: '1px solid', cursor: 'pointer',
            borderColor: filter === f ? '#1a56db' : '#1a2f4e',
            background: filter === f ? '#1a56db' : 'transparent',
            color: 'white', fontWeight: 600, fontSize: '0.8rem'
          }}>{f.toUpperCase()}</button>
        ))}
      </div>

      {loading ? <p style={{ opacity: 0.5 }}>Loading...</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {properties.length === 0 && <p style={{ opacity: 0.5 }}>No properties found.</p>}
          {properties.map(p => (
            <div key={p.id} style={{ background: '#0d1f3c', border: '1px solid #1a2f4e', padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.7rem', background: p.status === 'published' ? '#166534' : p.status === 'rejected' ? '#7f1d1d' : '#713f12', padding: '2px 8px', fontWeight: 700 }}>
                      {p.status?.toUpperCase()}
                    </span>
                    {p.featured && <span style={{ fontSize: '0.7rem', background: '#1a56db', padding: '2px 8px', fontWeight: 700 }}>⭐ FEATURED</span>}
                    <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>{p.type}</span>
                  </div>
                  <h3 style={{ fontWeight: 700, marginBottom: '4px' }}>{p.title}</h3>
                  <p style={{ opacity: 0.6, fontSize: '0.85rem', marginBottom: '2px' }}>📍 {p.location}</p>
                  <p style={{ opacity: 0.6, fontSize: '0.85rem', marginBottom: '2px' }}>💰 {p.price ? `₹${p.price}` : 'Price on Request'}</p>
                  {p.phone && <p style={{ color: '#4a9eff', fontSize: '0.85rem' }}>📞 {p.phone}</p>}
                  {p.description && <p style={{ opacity: 0.5, fontSize: '0.82rem', marginTop: '6px' }}>{p.description?.slice(0, 120)}...</p>}
                </div>
                {p.image_url && (
                  <img src={p.image_url} alt={p.title} style={{ width: '120px', height: '80px', objectFit: 'cover' }} />
                )}
              </div>

              <div style={{ display: 'flex', gap: '8px', marginTop: '1rem', flexWrap: 'wrap' }}>
                {p.status !== 'published' && <button onClick={() => updateStatus(p.id, 'published')} style={btn('#166534')}>✅ APPROVE</button>}
                {p.status !== 'rejected' && <button onClick={() => updateStatus(p.id, 'rejected')} style={btn('#7f1d1d')}>❌ REJECT</button>}
                {p.status !== 'draft' && <button onClick={() => updateStatus(p.id, 'draft')} style={btn('#713f12')}>⏸ DRAFT</button>}
                <button onClick={() => toggleFeatured(p.id, p.featured)} style={btn(p.featured ? '#4a4a00' : '#1a3a6b')}>
                  {p.featured ? '★ UNFEATURE' : '⭐ FEATURE'}
                </button>
                <button onClick={() => deleteProperty(p.id)} style={btn('#7f1d1d')}>🗑 DELETE</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
