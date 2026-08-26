import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase, ADMIN_EMAIL } from '../lib/supabase'

export default function AdminPage() {
  const [properties, setProperties] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('draft')
  const [isAdmin, setIsAdmin] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<any>({})
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user?.email !== ADMIN_EMAIL) {
        navigate('/')
      } else {
        setIsAdmin(true)
      }
    })
  }, [])

  useEffect(() => { if (isAdmin) fetchProperties() }, [filter, isAdmin])

  const fetchProperties = async () => {
    setLoading(true)
    let query = supabase.from('properties').select('*').order('created_at', { ascending: false })
    if (filter === 'draft') query = query.eq('status', 'draft')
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
    if (confirm('Delete this property permanently?')) {
      await supabase.from('properties').delete().eq('id', id)
      fetchProperties()
    }
  }

  const startEdit = (p: any) => {
    setEditingId(p.id)
    setEditForm({ ...p })
  }

  const saveEdit = async () => {
    await supabase.from('properties').update(editForm).eq('id', editingId)
    setEditingId(null)
    fetchProperties()
  }

  if (!isAdmin) return null

  const btn = (color: string): React.CSSProperties => ({
    padding: '6px 14px', border: 'none', background: color,
    color: 'white', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', borderRadius: '2px'
  })

  const inp: React.CSSProperties = {
    width: '100%', padding: '10px 12px', background: '#0d1b2a',
    border: '1px solid #1e3a5f', color: 'white', fontSize: '0.88rem',
    outline: 'none', marginBottom: '0.6rem', borderRadius: '3px'
  }

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', padding: '90px 2rem 4rem', background: '#0d1b2a' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.5rem' }}>⚙️ ADMIN DASHBOARD</h1>
      <p style={{ opacity: 0.5, marginBottom: '2rem' }}>Manage all property listings</p>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {[
          { key: 'draft', label: '⏳ PENDING' },
          { key: 'published', label: '✅ PUBLISHED' },
          { key: 'rejected', label: '❌ REJECTED' },
          { key: 'all', label: '📋 ALL' },
        ].map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)} style={{
            padding: '8px 20px', border: '1px solid', cursor: 'pointer',
            borderColor: filter === f.key ? '#1a56db' : '#1e3a5f',
            background: filter === f.key ? '#1a56db' : 'transparent',
            color: 'white', fontWeight: 600, fontSize: '0.8rem', borderRadius: '3px'
          }}>{f.label}</button>
        ))}
      </div>

      {loading ? <p style={{ opacity: 0.5 }}>Loading...</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {properties.length === 0 && <p style={{ opacity: 0.5 }}>No properties found.</p>}
          {properties.map(p => (
            <div key={p.id} style={{ background: '#112240', border: '1px solid #1e3a5f', padding: '1.5rem', borderRadius: '4px' }}>

              {editingId === p.id ? (
                /* Edit Mode */
                <div>
                  <h3 style={{ fontWeight: 700, marginBottom: '1rem', color: '#4a9eff' }}>✏️ EDITING: {p.title}</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
                    <div>
                      <label style={{ fontSize: '0.68rem', opacity: 0.5, display: 'block', marginBottom: '3px' }}>TITLE</label>
                      <input style={inp} value={editForm.title || ''} onChange={e => setEditForm({ ...editForm, title: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.68rem', opacity: 0.5, display: 'block', marginBottom: '3px' }}>TYPE</label>
                      <input style={inp} value={editForm.type || ''} onChange={e => setEditForm({ ...editForm, type: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.68rem', opacity: 0.5, display: 'block', marginBottom: '3px' }}>LOCATION</label>
                      <input style={inp} value={editForm.location || ''} onChange={e => setEditForm({ ...editForm, location: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.68rem', opacity: 0.5, display: 'block', marginBottom: '3px' }}>PRICE</label>
                      <input style={inp} value={editForm.price || ''} onChange={e => setEditForm({ ...editForm, price: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.68rem', opacity: 0.5, display: 'block', marginBottom: '3px' }}>ADDRESS</label>
                      <input style={inp} value={editForm.address || ''} onChange={e => setEditForm({ ...editForm, address: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.68rem', opacity: 0.5, display: 'block', marginBottom: '3px' }}>SIZE</label>
                      <input style={inp} value={editForm.sqft || ''} onChange={e => setEditForm({ ...editForm, sqft: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.68rem', opacity: 0.5, display: 'block', marginBottom: '3px' }}>BEDROOMS</label>
                      <input style={inp} value={editForm.bedrooms || ''} onChange={e => setEditForm({ ...editForm, bedrooms: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.68rem', opacity: 0.5, display: 'block', marginBottom: '3px' }}>BATHROOMS</label>
                      <input style={inp} value={editForm.bathrooms || ''} onChange={e => setEditForm({ ...editForm, bathrooms: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontSize: '0.68rem', opacity: 0.5, display: 'block', marginBottom: '3px' }}>DESCRIPTION</label>
                    <textarea rows={3} style={{ ...inp, resize: 'vertical' }} value={editForm.description || ''} onChange={e => setEditForm({ ...editForm, description: e.target.value })} />
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '0.5rem' }}>
                    <button onClick={saveEdit} style={btn('#166534')}>💾 SAVE CHANGES</button>
                    <button onClick={() => setEditingId(null)} style={btn('#4a4a4a')}>✕ CANCEL</button>
                  </div>
                </div>
              ) : (
                /* View Mode */
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <span style={{
                          fontSize: '0.7rem',
                          background: p.status === 'published' ? '#166534' : p.status === 'rejected' ? '#7f1d1d' : '#713f12',
                          padding: '3px 10px', fontWeight: 700, borderRadius: '2px'
                        }}>{p.status?.toUpperCase()}</span>
                        {p.featured && <span style={{ fontSize: '0.7rem', background: '#1a56db', padding: '3px 10px', fontWeight: 700, borderRadius: '2px' }}>⭐ FEATURED</span>}
                        <span style={{ fontSize: '0.72rem', opacity: 0.5 }}>{p.type}</span>
                      </div>
                      <h3 style={{ fontWeight: 700, marginBottom: '4px', fontSize: '1rem' }}>{p.title}</h3>
                      <p style={{ opacity: 0.6, fontSize: '0.85rem', marginBottom: '2px' }}>📍 {p.location}</p>
                      <p style={{ opacity: 0.6, fontSize: '0.85rem', marginBottom: '2px' }}>
                        💰 {p.price ? `₹${p.price}` : 'Price on Request'}
                        {p.price_type && <span style={{ opacity: 0.6 }}> ({p.price_type})</span>}
                      </p>
                      {p.sqft && <p style={{ opacity: 0.6, fontSize: '0.85rem', marginBottom: '2px' }}>📐 {p.sqft} {p.size_unit || ''}</p>}
                      {p.phone && <p style={{ color: '#4a9eff', fontSize: '0.85rem', marginBottom: '2px' }}>📞 {p.phone}</p>}
                      {p.description && <p style={{ opacity: 0.5, fontSize: '0.82rem', marginTop: '6px' }}>{p.description?.slice(0, 150)}...</p>}
                    </div>
                    {p.image_url && (
                      <img src={p.image_url} alt={p.title} style={{ width: '130px', height: '90px', objectFit: 'cover', borderRadius: '3px' }} />
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '1rem', flexWrap: 'wrap' }}>
                    {p.status !== 'published' && <button onClick={() => updateStatus(p.id, 'published')} style={btn('#166534')}>✅ APPROVE</button>}
                    {p.status !== 'rejected' && <button onClick={() => updateStatus(p.id, 'rejected')} style={btn('#7f1d1d')}>❌ REJECT</button>}
                    {p.status !== 'draft' && <button onClick={() => updateStatus(p.id, 'draft')} style={btn('#713f12')}>⏸ PENDING</button>}
                    <button onClick={() => toggleFeatured(p.id, p.featured)} style={btn(p.featured ? '#4a4a00' : '#1a3a6b')}>
                      {p.featured ? '★ UNFEATURE' : '⭐ FEATURE'}
                    </button>
                    <button onClick={() => startEdit(p)} style={btn('#1a4a6b')}>✏️ EDIT</button>
                    <button onClick={() => deleteProperty(p.id)} style={btn('#7f1d1d')}>🗑 DELETE</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
