import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function ListPropertyPage() {
  const [form, setForm] = useState({
    title: '', type: '', price: '', location: '',
    address: '', bedrooms: '', sqft: '', description: '', phone: ''
  })
  const [image, setImage] = useState<File | null>(null)
  const [video, setVideo] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    let image_url = ''
    let video_url = ''

    if (image) {
      const { data } = await supabase.storage
        .from('property-images')
        .upload(`properties/${Date.now()}-${image.name}`, image)
      if (data) {
        const { data: urlData } = supabase.storage
          .from('property-images')
          .getPublicUrl(data.path)
        image_url = urlData.publicUrl
      }
    }

    if (video) {
      const { data } = await supabase.storage
        .from('property-images')
        .upload(`properties/videos/${Date.now()}-${video.name}`, video)
      if (data) {
        const { data: urlData } = supabase.storage
          .from('property-images')
          .getPublicUrl(data.path)
        video_url = urlData.publicUrl
      }
    }

    await supabase.from('properties').insert([{
      ...form,
      image_url,
      video_url,
      status: 'draft'
    }])

    setSuccess(true)
    setLoading(false)
  }

  const inputStyle = {
    width: '100%', padding: '14px 16px', background: '#111',
    border: '1px solid #333', color: 'white', fontSize: '1rem',
    outline: 'none', marginBottom: '1rem'
  }

  if (success) return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', textAlign: 'center', padding: '70px 1rem'
    }}>
      <div>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
        <h2 style={{ fontWeight: 800, marginBottom: '1rem' }}>PROPERTY SUBMITTED!</h2>
        <p style={{ opacity: 0.6, marginBottom: '2rem' }}>Our team will review and publish your listing soon.</p>
        <button onClick={() => navigate('/')} style={{
          background: 'white', color: 'black', border: 'none',
          padding: '12px 32px', fontWeight: 700, cursor: 'pointer'
        }}>GO HOME</button>
      </div>
    </div>
  )

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', padding: '90px 2rem 4rem' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '0.5rem' }}>LIST YOUR PROPERTY</h1>
        <p style={{ opacity: 0.5, marginBottom: '3rem' }}>Fill in the details below and our team will get in touch</p>

        <form onSubmit={handleSubmit}>
          <input placeholder="Property Title" style={inputStyle} required
            value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />

          <select style={{ ...inputStyle, appearance: 'none' }} required
            value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            <option value="">Select Property Type</option>
            <option>Residential</option>
            <option>Commercial</option>
            <option>Industrial</option>
            <option>Plot</option>
            <option>Rental</option>
          </select>

          <input placeholder="Price (e.g. 50 Lakh)" style={inputStyle}
            value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />

          <input placeholder="Location (e.g. Sector 89, Mohali)" style={inputStyle} required
            value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />

          <input placeholder="Full Address" style={inputStyle}
            value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <input placeholder="Bedrooms" style={{ ...inputStyle, marginBottom: 0 }} type="number"
              value={form.bedrooms} onChange={e => setForm({ ...form, bedrooms: e.target.value })} />
            <input placeholder="Area (sqft)" style={{ ...inputStyle, marginBottom: 0 }} type="number"
              value={form.sqft} onChange={e => setForm({ ...form, sqft: e.target.value })} />
          </div>
          <div style={{ marginBottom: '1rem' }} />

          <textarea placeholder="Property Description" rows={4}
            style={{ ...inputStyle, resize: 'vertical' }}
            value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />

          <input placeholder="Your Phone Number" style={inputStyle} required
            value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.8rem', letterSpacing: '0.1em', opacity: 0.6, display: 'block', marginBottom: '0.5rem' }}>
              UPLOAD IMAGE
            </label>
            <input type="file" accept="image/*" onChange={e => setImage(e.target.files?.[0] || null)}
              style={{ ...inputStyle, padding: '10px' }} />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ fontSize: '0.8rem', letterSpacing: '0.1em', opacity: 0.6, display: 'block', marginBottom: '0.5rem' }}>
              UPLOAD VIDEO (OPTIONAL)
            </label>
            <input type="file" accept="video/*" onChange={e => setVideo(e.target.files?.[0] || null)}
              style={{ ...inputStyle, padding: '10px' }} />
          </div>

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '16px', background: 'white', color: 'black',
            border: 'none', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.08em'
          }}>
            {loading ? 'SUBMITTING...' : 'SUBMIT PROPERTY'}
          </button>
        </form>
      </div>
    </div>
  )
}
