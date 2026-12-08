import { useState } from 'react'
import { supabase } from '../lib/supabase'
import Footer from '../components/Footer'

const team = [
  { name: 'Mr. Harbans Singh', role: 'RETD TEHSILDAR', area: 'All Land Queries', phone: '8146847700' },
  { name: 'Mr. Sehaj Paul', role: 'MANAGING DIRECTOR', area: 'Plots & Flats / Rental', phone: '8054669065' },
  { name: 'Mr. Aryan Paul', role: 'MANAGING DIRECTOR', area: 'Plots & Flats / Rental', phone: '9780702089' },
]

const topics = ['Selling a Property', 'Buying a Property', 'Renting a Property', 'Property Investment', 'Construction / Legal Services', 'Other']
const navy = '#0a1628'

const field: React.CSSProperties = {
  width: '100%', padding: '1.3rem 0.4rem', background: 'transparent', border: 'none',
  borderBottom: '1px solid #cfd6e2', color: navy, fontSize: '1.05rem', outline: 'none', fontFamily: 'inherit'
}

const WaIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', topic: topics[0], message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.from('submissions').insert([{
      name: form.name, phone: form.phone, email: form.email,
      message: `[${form.topic}] ${form.message}`
    }])
    if (error) setError('Could not send your enquiry. Please call or WhatsApp us instead.')
    else setSuccess(true)
    setLoading(false)
  }

  return (
    <div>
      <div style={{ background: '#f4f6fb', color: navy, minHeight: '100vh', paddingTop: '70px' }}>
        <div style={{
          padding: '4.5rem 3.5rem 5rem', maxWidth: '1500px', margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '5rem'
        }}>
          {/* left */}
          <div>
            <p style={{ letterSpacing: '0.4em', fontSize: '0.8rem', color: '#6b7a90', marginBottom: '1.2rem' }}>GET IN TOUCH</p>
            <h1 style={{ fontSize: 'clamp(2.8rem, 6vw, 4.6rem)', fontWeight: 900, lineHeight: 1.02, marginBottom: '2.2rem' }}>
              LET'S TALK<br />PROPERTY
            </h1>
            <p style={{ color: '#4a5568', lineHeight: 1.9, maxWidth: '470px', marginBottom: '3.5rem' }}>
              Whether you're selling, looking to invest, or just need advice — our team is here to help.
            </p>

            <p style={{ letterSpacing: '0.35em', fontSize: '0.78rem', color: '#6b7a90', marginBottom: '1.4rem' }}>OUR TEAM</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', maxWidth: '620px' }}>
              {team.map(m => (
                <div key={m.name} style={{ background: '#fafbfd', border: '1px solid #dde3ee', padding: '1.5rem 1.8rem', display: 'flex', alignItems: 'center', gap: '1.6rem' }}>
                  <div style={{ width: '40px', textAlign: 'center', fontWeight: 800, fontSize: '1.1rem' }}>{m.name.replace('Mr. ', '')[0]}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{m.name}</div>
                    <div style={{ fontSize: '0.8rem', color: '#4a5568', letterSpacing: '0.04em', margin: '4px 0' }}>{m.role}</div>
                    <div style={{ fontSize: '0.8rem', color: '#8794a8' }}>{m.area}</div>
                  </div>
                  <a href={`tel:+91${m.phone}`} aria-label={`Call ${m.name}`} style={{ color: '#8794a8', display: 'flex' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z" /></svg>
                  </a>
                  <a href={`https://wa.me/91${m.phone}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${m.name}`}
                    style={{ background: '#25D366', width: '46px', height: '46px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <WaIcon />
                  </a>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '2.6rem', display: 'flex', alignItems: 'center', gap: '1.6rem' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8794a8" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 7l9 6 9-6" /></svg>
              <div>
                <div style={{ fontSize: '0.72rem', letterSpacing: '0.25em', color: '#6b7a90', marginBottom: '4px' }}>EMAIL</div>
                <a href="mailto:baajiestates@gmail.com" style={{ fontSize: '1.15rem', fontWeight: 500 }}>baajiestates@gmail.com</a>
              </div>
            </div>
          </div>

          {/* right: form */}
          <div>
            {success ? (
              <div style={{ background: 'white', border: '1px solid #dde3ee', padding: '2.5rem' }}>
                <div style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: '0.6rem' }}>Thank you!</div>
                <p style={{ color: '#4a5568', lineHeight: 1.8 }}>Your enquiry has been sent. Our team will get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <input style={field} placeholder="Your Full Name *" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                <input style={field} placeholder="Phone Number *" type="tel" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                <input style={field} placeholder="Email Address (optional)" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                <select style={{ ...field, padding: '1.3rem 0.2rem' }} value={form.topic} onChange={e => setForm({ ...form, topic: e.target.value })}>
                  {topics.map(t => <option key={t}>{t}</option>)}
                </select>
                <textarea style={{ ...field, minHeight: '170px', resize: 'vertical' }} placeholder="Tell us about your property or enquiry *" required
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                {error && <p style={{ color: '#b91c1c', margin: '1rem 0 0', fontSize: '0.92rem' }}>{error}</p>}
                <button type="submit" disabled={loading} style={{
                  width: '100%', marginTop: '2.4rem', padding: '1.5rem', background: 'white', color: navy,
                  border: '1px solid #dde3ee', fontWeight: 800, letterSpacing: '0.35em', fontSize: '0.9rem', cursor: 'pointer'
                }}>{loading ? 'SENDING…' : 'SEND ENQUIRY'}</button>
              </form>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
