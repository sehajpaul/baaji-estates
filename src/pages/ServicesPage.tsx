import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

const services = [
  { title: 'Property Documentation', tag: '', text: 'Complete documentation services — registry, mutation, fard, intkal and all legal paperwork handled professionally.' },
  { title: 'Land Dispute Solutions', tag: 'SPECIALIST SERVICE', text: 'Expert guidance for all kinds of land disputes — boundary issues, ownership conflicts, illegal possession cases and court matters.' },
  { title: 'After Sale Services', tag: 'CHARGES APPLY', text: 'Post-sale support including paperwork completion, utility transfers and any follow-up assistance.' },
  { title: 'House Construction', tag: 'SPECIALIST SERVICE', text: 'We build houses of any kind and size — from modest homes to luxury residences. Complete construction with quality materials.' },
  { title: 'Farmhouse Construction', tag: 'SPECIALIST SERVICE', text: 'We design and build beautiful farmhouses — weekend retreats, agricultural stays or luxury rural homes with complete amenities.' },
  { title: 'Boundary Wall Construction', tag: 'SPECIALIST SERVICE', text: 'Professional boundary wall construction for residential, commercial and agricultural properties.' },
  { title: 'Underground Bunker Construction', tag: 'SPECIALIST SERVICE', text: 'Specialist construction of underground bunkers and safe rooms — built for security and durability.' },
]

const navy = '#0a1628'

export default function ServicesPage() {
  return (
    <div>
      <div style={{ background: '#f4f6fb', color: navy, minHeight: '100vh', paddingTop: '70px' }}>
        <div style={{ padding: '4.5rem 3.5rem 5rem', maxWidth: '1500px', margin: '0 auto' }}>
          <p style={{ letterSpacing: '0.4em', fontSize: '0.8rem', color: '#6b7a90', marginBottom: '1rem' }}>WHAT WE OFFER</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '2rem', flexWrap: 'wrap', marginBottom: '3.5rem' }}>
            <h1 style={{ fontSize: 'clamp(2.6rem, 7vw, 5.5rem)', fontWeight: 900, lineHeight: 1 }}>OUR SERVICES</h1>
            <p style={{ maxWidth: '520px', color: '#4a5568', lineHeight: 1.8 }}>
              From buying and selling to construction and legal services — Baaji Estates is your complete real estate partner.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', borderTop: `1px solid ${navy}`, borderLeft: `1px solid ${navy}` }}>
            {services.map(s => (
              <div key={s.title} style={{
                background: 'white', padding: '2.6rem 3rem 2.4rem', borderRight: `1px solid ${navy}`, borderBottom: `1px solid ${navy}`,
                display: 'flex', flexDirection: 'column'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.6rem', minHeight: '3.4rem' }}>
                  <h2 style={{ fontSize: '1.35rem', fontWeight: 800, lineHeight: 1.25 }}>{s.title.toUpperCase()}</h2>
                  {s.tag && (
                    <span style={{
                      flexShrink: 0, border: '1px solid #f3c969', color: '#e0a100', fontSize: '0.62rem',
                      letterSpacing: '0.12em', padding: '5px 10px', whiteSpace: 'nowrap'
                    }}>{s.tag}</span>
                  )}
                </div>
                <p style={{ color: '#4a5568', lineHeight: 1.8, marginBottom: '2rem', flex: 1 }}>{s.text}</p>
                <Link to="/contact" style={{ fontSize: '0.78rem', letterSpacing: '0.3em', fontWeight: 700, color: '#4a5568' }}>ENQUIRE NOW →</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
