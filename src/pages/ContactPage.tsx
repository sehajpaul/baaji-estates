import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await supabase.from('submissions').insert([form])
    setSuccess(true)
    setLoading(false)
  }

  const inp: React.CSSProperties = { width: '100%', padding: '13px 16px', background: '#0d1f3c', border: '1px solid #1a2f4e', color: 'white', fontSize: '0.95rem', outline: 'none', marginBottom: '1rem' }
  const lbl: React.CSSProperties = { fontSize: '0.72rem', letterSpacing: '0.1em', opacity: 0.55, display: 'block', marginBottom: '5px' }

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', padding: '90px 3rem 4rem', background: '#0a1628' }}>
      <h1 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '0.5rem' }}>CONTACT US</h1>
      <p style={{ opacity: 0.5, marginBottom: '3rem' }}>Get in touch with our expert team</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', maxWidth: '950px' }}>
        <div>
          <h2 style={{ fontWeight: 700, marginBottom: '2rem', fontSize: '1.1rem', letterSpacing: '0.05em' }}>OFFICE DETAILS</h2>
          {[
            { label: 'ADDRESS', value: 'Plot No. 3636, Block-D, Sector-89, Mohali, Punjab' },
            { label: 'PHONE', value: '8146847700 | 8054669065 | 9780702089' },
            { label: 'EMAIL', value: 'baajiestates@gmail.com' },
            { label: 'HOURS', value: 'Mon-Sat: 9:00 AM - 7:00 PM' },
          ].map((item, i) => (
            <div key={i} style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.68rem', letterSpacing: '0.12em', opacity: 0.45, marginBottom: '0.3rem' }}>{item.label}</div>
              <div style={{ fontWeight: 500, opacity: 0.9 }}>{item.value}</div>
            </div>
          ))}
          <a href="https://wa.me/918146847700" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#25D366', color: 'white', padding: '12px 24px', fontWeight: 700, fontSize: '0.88rem', marginTop: '1rem' }}>
            💬 WHATSAPP US
          </a>
        </div>
        <div>
          <h2 style={{ fontWeight: 700, marginBottom: '2rem', fontSize: '1.1rem', letterSpacing: '0.05em' }}>SEND A MESSAGE</h2>
          {success ? (
            <div style={{ background: '#14532d', padding: '20px', color: '#4ade80' }}>✅ Message sent! We'll get back to you soon.</div>
          ) : (
            <form onSubmit={handleSubmit}>
              <label style={lbl}>YOUR NAME</label>
              <input type="text" placeholder="Full name" style={inp} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              <label style={lbl}>EMAIL</label>
              <input type="email" placeholder="Email address" style={inp} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
              <label style={lbl}>PHONE</label>
              <input type="tel" placeholder="Phone number" style={inp} value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              <label style={lbl}>MESSAGE</label>
              <textarea placeholder="Your message..." rows={5} style={{ ...inp, resize: 'vertical' }} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
              <button type="submit" disabled={loading} style={{ width: '100%', padding: '14px', background: '#1a56db', color: 'white', border: 'none', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}>
                {loading ? 'SENDING...' : 'SEND MESSAGE →'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
