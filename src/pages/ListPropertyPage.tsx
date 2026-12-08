import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const mainTypes = ['House', 'Flat', 'Farmhouse', 'Plot', 'Agricultural Land', 'Commercial Building', 'Industrial Building', 'Rental Property', 'Abroad Property']
const plotSubTypes = ['Residential Plot', 'Commercial Plot', 'Industrial Plot']
const rentalSubTypes = ['Residential Rental', 'Commercial Rental', 'Industrial Rental']

export default function ListPropertyPage() {
  const [mainType, setMainType] = useState('')
  const [subType, setSubType] = useState('')
  const [form, setForm] = useState<any>({})
  const [image, setImage] = useState<File | null>(null)
  const [video, setVideo] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const finalType = subType || mainType

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    let image_url = '', video_url = ''

    if (image) {
      const { data } = await supabase.storage.from('property-images').upload(`properties/${Date.now()}-${image.name}`, image)
      if (data) {
        const { data: u } = supabase.storage.from('property-images').getPublicUrl(data.path)
        image_url = u.publicUrl
      }
    }
    if (video) {
      const { data } = await supabase.storage.from('property-images').upload(`properties/videos/${Date.now()}-${video.name}`, video)
      if (data) {
        const { data: u } = supabase.storage.from('property-images').getPublicUrl(data.path)
        video_url = u.publicUrl
      }
    }

    await supabase.from('properties').insert([{
      ...form, type: finalType, image_url, video_url, status: 'draft'
    }])
    setSuccess(true)
    setLoading(false)
  }

  const inp: React.CSSProperties = {
    width: '100%', padding: '13px 16px', background: '#112240',
    border: '1px solid #1e3a5f', color: 'white', fontSize: '0.95rem',
    outline: 'none', marginBottom: '1rem', borderRadius: '3px'
  }
  const lbl: React.CSSProperties = {
    fontSize: '0.72rem', letterSpacing: '0.1em', opacity: 0.6,
    display: 'block', marginBottom: '5px'
  }
  const typeBtn = (active: boolean): React.CSSProperties => ({
    padding: '12px 8px', border: '1px solid', cursor: 'pointer',
    borderColor: active ? '#1a56db' : '#1e3a5f',
    background: active ? '#1a56db' : '#112240',
    color: 'white', fontWeight: 600, fontSize: '0.8rem', borderRadius: '3px'
  })

  if (success) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: '#0d1b2a' }}>
      <div>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
        <h2 style={{ fontWeight: 800, marginBottom: '1rem' }}>PROPERTY SUBMITTED!</h2>
        <p style={{ opacity: 0.6, marginBottom: '2rem' }}>Our team will review and publish your listing soon.</p>
        <button onClick={() => navigate('/')} style={{ background: '#1a56db', color: 'white', border: 'none', padding: '12px 32px', fontWeight: 700, cursor: 'pointer' }}>GO HOME</button>
      </div>
    </div>
  )

  const showForm = finalType && (mainType !== 'Plot' || subType) && (mainType !== 'Rental Property' || subType)

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', padding: '90px 2rem 4rem', background: '#0d1b2a' }}>
      <div style={{ maxWidth: '650px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '0.5rem' }}>LIST YOUR PROPERTY</h1>
        <p style={{ opacity: 0.5, marginBottom: '2.5rem' }}>Select property type and fill in the details</p>

        {/* Step 1 — Main Type */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={lbl}>STEP 1 — SELECT PROPERTY TYPE</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.8rem' }}>
            {mainTypes.map(t => (
              <button key={t} type="button"
                onClick={() => { setMainType(t); setSubType(''); setForm({}) }}
                style={typeBtn(mainType === t)}>
                {t === 'House' ? '🏠' : t === 'Flat' ? '🏙️' : t === 'Plot' ? '📐' : t === 'Farmhouse' ? '🏡' : t === 'Commercial Building' ? '🏢' : t === 'Industrial Building' ? '🏭' : t === 'Agricultural Land' ? '🌾' : t === 'Rental Property' ? '🔑' : '✈️'} {t}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2 — Plot subtypes */}
        {mainType === 'Plot' && (
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={lbl}>STEP 2 — SELECT PLOT TYPE</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.8rem' }}>
              {plotSubTypes.map(t => (
                <button key={t} type="button" onClick={() => setSubType(t)} style={typeBtn(subType === t)}>{t}</button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 — Rental subtypes */}
        {mainType === 'Rental Property' && (
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={lbl}>STEP 2 — SELECT RENTAL TYPE</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.8rem' }}>
              {rentalSubTypes.map(t => (
                <button key={t} type="button" onClick={() => setSubType(t)} style={typeBtn(subType === t)}>{t}</button>
              ))}
            </div>
          </div>
        )}

        {/* Form */}
        {showForm && (
          <form onSubmit={handleSubmit}>

            <label style={lbl}>PROPERTY TITLE *</label>
            <input placeholder={`e.g. ${finalType} in Sector 89 Mohali`} style={inp} required
              value={form.title || ''} onChange={e => setForm({ ...form, title: e.target.value })} />

            {/* Abroad — Country */}
            {mainType === 'Abroad Property' && (
              <>
                <label style={lbl}>COUNTRY *</label>
                <input placeholder="e.g. UAE, Canada, UK" style={inp} required
                  value={form.country || ''} onChange={e => setForm({ ...form, country: e.target.value })} />
              </>
            )}

            <label style={lbl}>CITY / AREA *</label>
            <input placeholder="e.g. Sector 89, Mohali" style={inp} required
              value={form.location || ''} onChange={e => setForm({ ...form, location: e.target.value })} />

            <label style={lbl}>FULL ADDRESS</label>
            <input placeholder="Complete address" style={inp}
              value={form.address || ''} onChange={e => setForm({ ...form, address: e.target.value })} />

            {/* House & Flat fields */}
            {(mainType === 'House' || mainType === 'Flat') && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={lbl}>BEDROOMS</label>
                    <select style={{ ...inp, marginBottom: 0 }}
                      value={form.bedrooms || ''} onChange={e => setForm({ ...form, bedrooms: e.target.value })}>
                      <option value="">Select</option>
                      {['1','2','3','4','5','6+'].map(n => <option key={n}>{n}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={lbl}>BATHROOMS</label>
                    <select style={{ ...inp, marginBottom: 0 }}
                      value={form.bathrooms || ''} onChange={e => setForm({ ...form, bathrooms: e.target.value })}>
                      <option value="">Select</option>
                      {['1','2','3','4','5+'].map(n => <option key={n}>{n}</option>)}
                    </select>
                  </div>
                  {mainType === 'House' && (
                    <div>
                      <label style={lbl}>FLOORS</label>
                      <select style={{ ...inp, marginBottom: 0 }}
                        value={form.floors || ''} onChange={e => setForm({ ...form, floors: e.target.value })}>
                        <option value="">Select</option>
                        {['1','2','3','4+'].map(n => <option key={n}>{n}</option>)}
                      </select>
                    </div>
                  )}
                  {mainType === 'Flat' && (
                    <div>
                      <label style={lbl}>FLOOR NO.</label>
                      <input placeholder="e.g. 3" style={{ ...inp, marginBottom: 0 }}
                        value={form.floors || ''} onChange={e => setForm({ ...form, floors: e.target.value })} />
                    </div>
                  )}
                </div>
                <div style={{ marginBottom: '1rem' }} />
              </>
            )}

            {/* Size fields — House, Flat, Plot, Rental */}
            {(mainType === 'House' || mainType === 'Flat' || mainType === 'Farmhouse' || mainType === 'Plot' || mainType === 'Commercial Building' || mainType === 'Industrial Building' || mainType === 'Rental Property') && (
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={lbl}>SIZE / AREA</label>
                  <input placeholder="e.g. 5, 1200, 2000" style={{ ...inp, marginBottom: 0 }}
                    value={form.sqft || ''} onChange={e => setForm({ ...form, sqft: e.target.value })} />
                </div>
                <div>
                  <label style={lbl}>UNIT</label>
                  <select style={{ ...inp, marginBottom: 0 }}
                    value={form.size_unit || ''} onChange={e => setForm({ ...form, size_unit: e.target.value })}>
                    <option value="">Select</option>
                    <option>Marla</option>
                    <option>Kanal</option>
                    <option>Sq ft</option>
                    <option>Sq yards</option>
                    <option>Sq meters</option>
                  </select>
                </div>
              </div>
            )}

            {/* Agricultural Land */}
            {mainType === 'Agricultural Land' && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={lbl}>LAND AREA</label>
                    <input placeholder="e.g. 10" style={{ ...inp, marginBottom: 0 }}
                      value={form.sqft || ''} onChange={e => setForm({ ...form, sqft: e.target.value })} />
                  </div>
                  <div>
                    <label style={lbl}>UNIT</label>
                    <select style={{ ...inp, marginBottom: 0 }}
                      value={form.size_unit || ''} onChange={e => setForm({ ...form, size_unit: e.target.value })}>
                      <option value="">Select</option>
                      <option>Acres</option>
                      <option>Kanal</option>
                      <option>Bigha</option>
                    </select>
                  </div>
                </div>
                <div style={{ marginBottom: '1rem' }} />
                <label style={lbl}>LAND TYPE</label>
                <select style={inp} value={form.land_type || ''} onChange={e => setForm({ ...form, land_type: e.target.value })}>
                  <option value="">Select Land Type</option>
                  <option>Farmland</option>
                  <option>Orchard</option>
                  <option>Irrigation Land</option>
                  <option>Other</option>
                </select>
              </>
            )}

            <div style={{ marginTop: '1rem' }} />

            {/* Listing Type */}
            <label style={lbl}>LISTING TYPE</label>
            <select style={inp} value={form.listing_type || ''} onChange={e => setForm({ ...form, listing_type: e.target.value })}>
              <option value="">Select</option>
              <option>For Sale</option>
              <option>For Rent</option>
              <option>For Lease</option>
            </select>

            {/* Price */}
            <label style={lbl}>PRICE (₹)</label>
            <input placeholder="e.g. 50 Lakh / 1.2 Crore / Price on Request" style={inp}
              value={form.price || ''} onChange={e => setForm({ ...form, price: e.target.value })} />

            {/* Price Type */}
            <label style={lbl}>PRICE TYPE</label>
            <select style={inp} value={form.price_type || ''} onChange={e => setForm({ ...form, price_type: e.target.value })}>
              <option value="">Select</option>
              <option>Total Price</option>
              <option>Per Sq ft</option>
              <option>Per Sq yard</option>
              <option>Per Marla</option>
              <option>Per Kanal</option>
              <option>Per Month</option>
            </select>

            {/* Description */}
            <label style={lbl}>DESCRIPTION</label>
            <textarea placeholder="Describe the property in detail..." rows={4}
              style={{ ...inp, resize: 'vertical' }}
              value={form.description || ''} onChange={e => setForm({ ...form, description: e.target.value })} />

            {/* Phone */}
            <label style={lbl}>YOUR PHONE NUMBER *</label>
            <input placeholder="Your contact number" style={inp} required
              value={form.phone || ''} onChange={e => setForm({ ...form, phone: e.target.value })} />

            {/* Image */}
            <label style={lbl}>UPLOAD PROPERTY IMAGE</label>
            <input type="file" accept="image/*" style={{ ...inp, padding: '10px' }}
              onChange={e => setImage(e.target.files?.[0] || null)} />

            {/* Video */}
            <label style={lbl}>UPLOAD PROPERTY VIDEO (OPTIONAL)</label>
            <input type="file" accept="video/*" style={{ ...inp, padding: '10px' }}
              onChange={e => setVideo(e.target.files?.[0] || null)} />

            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '16px', background: '#1a56db', color: 'white',
              border: 'none', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.08em',
              borderRadius: '3px', marginTop: '0.5rem', cursor: 'pointer'
            }}>
              {loading ? 'SUBMITTING...' : 'SUBMIT PROPERTY →'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
