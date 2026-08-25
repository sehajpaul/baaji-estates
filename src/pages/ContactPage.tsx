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

  const inputStyle = {
    width: '100%', padding: '14px 16px', background: '#111',
    border: '1px solid #333', color: 'white', fontSize: '1rem',
    outline: 'none', marginBottom: '1rem'
  }

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', padding: '90px 2rem 4rem' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '0.5rem' }}>CONTACT US</h1>
      <p style={{ opacity: 0.5, marginBottom: '3rem' }}>Get in touch with our team</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', maxWidth: '1000px' }}>
        {/* Contact Info */}
        <div>
          <h2 style={{ fontWeight: 700, marginBottom: '2rem', fontSize: '1.2rem' }}>OFFICE DETAILS</h2>
          {[
            { label: 'ADDRESS', value: 'Plot No. 3636, Block-D, Sector-89, Mohali, Punjab' },
            { label: 'PHONE', value: '8146847700 | 8054669065 | 9780702089' },
            { label: 'EMAIL', value: 'baajiestates@gmail.com' },
            { label: 'HOURS', value: 'Mon-Sat: 9:00 AM - 7:00 PM' },
          ].map((item, i) => (
            <div key={i} style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.1em', opacity: 0.5, marginBottom: '0.3rem' }}>{item.label}</div>
              <div style={{ fontWeight: 500 }}>{item.value}</div>
            </div>
          ))}

          {/* WhatsApp Button */}
          <a href="https://wa.me/918146847700" target="_blank" rel="noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            background: '#25D366', color: 'white', padding: '12px 24px',
            fontWeight: 700, fontSize: '0.9rem', marginTop: '1rem'
          }}>
            💬 WHATSAPP US
          </a>
        </div>

        {/* Contact Form */}
        <div>
          <h2 style={{ fontWeight: 700, marginBottom: '2rem', fontSize: '1.2rem' }}>SEND A MESSAGE</h2>
          {success ? (
            <div style={{
              background: '#00ff0020', border: '1px solid #00ff00',
              padding: '20px', color: '#00ff88'
            }}>
              ✅ Message sent! We'll get back to you soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Your name" style={inputStyle}
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              <input type="email" placeholder="Email address" style={inputStyle}
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
              <input type="tel" placeholder="Phone number" style={inputStyle}
                value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              <textarea placeholder="Your message" rows={5} style={{ ...inputStyle, resize: 'vertical' }}
                value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
              <button type="submit" disabled={loading} style={{
                width: '100%', padding: '14px', background: 'white', color: 'black',
                border: 'none', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.05em'
              }}>
                {loading ? 'SENDING...' : 'SEND MESSAGE'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
