import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { EVENTS_CONFIG, SERVICES_CONFIG, FEATURES_CONFIG, PACKAGES_CONFIG, BUDGETS_CONFIG } from '../config';

const GOLD = '#B88846';

function EditBtn({ onClick }) {
  return (
    <button onClick={onClick} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '5px 12px', borderRadius: 6, background: '#FFFFFF', border: '1px solid #E5E7EB', color: '#111827', fontFamily: 'Poppins, sans-serif', fontSize: 12, cursor: 'pointer' }}>
      <span className="material-symbols-outlined" style={{ fontSize: 14 }}>edit</span>
      Edit
    </button>
  );
}

function Card({ children, style }) {
  return <div style={{ background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: 12, padding: '18px 20px', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', ...style }}>{children}</div>;
}

function CardHeader({ title, onEdit }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 12, marginBottom: 12, borderBottom: '1px solid #E5E7EB' }}>
      <span style={{ fontFamily: '"Playfair Display", serif', fontSize: 16, fontWeight: 600, color: '#111827' }}>{title}</span>
      <EditBtn onClick={onEdit} />
    </div>
  );
}

function Badge({ label, gold }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '4px 12px', borderRadius: 20, background: '#F9FAFB', border: `1px solid ${gold ? 'rgba(184,136,70,0.45)' : '#E5E7EB'}`, fontFamily: 'Poppins, sans-serif', fontSize: 12, color: '#111827' }}>
      {label}
    </span>
  );
}

export default function RequirementsPage() {
  const { formData, update } = useBooking();
  const navigate = useNavigate();
  const [confirmed, setConfirmed] = useState(formData.confirmed);
  const [error, setError] = useState('');

  const { event, services, additionalFeatures, package: pkg, budget, customer: c } = formData;
  const evObj = EVENTS_CONFIG.find(e => e.id === event);
  const pkgObj = PACKAGES_CONFIG.find(p => p.id === pkg);
  const bdgObj = BUDGETS_CONFIG.find(b => b.id === budget);
  const srvList = services.map(id => SERVICES_CONFIG.find(s => s.id === id)).filter(Boolean);
  const featList = additionalFeatures.map(id => FEATURES_CONFIG.find(f => f.id === id)).filter(Boolean);

  function handleSubmit() {
    if (!confirmed) { setError('Please confirm that the information provided above is correct before submitting.'); return; }
    update({ confirmed: true });
    navigate('/thank-you');
  }

  return (
    <div style={{ padding: '28px 32px 40px', width: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <Card>
          <CardHeader title="1. Event Details" onEdit={() => navigate('/#events')} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px', fontFamily: 'Poppins, sans-serif', fontSize: 12 }}>
            {[['Selected Event', evObj?.name], ['Event Date', c.eventDate], ['Event Location', c.eventLocation], ['Event Venue', c.venue]].map(([k, v]) => (
              <div key={k}><div style={{ color: '#6B7280', marginBottom: 2 }}>{k}</div><div style={{ fontWeight: 600, color: '#111827' }}>{v || '—'}</div></div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="2. Photography & Videography" onEdit={() => navigate('/services')} />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {srvList.map(s => <Badge key={s.id} label={s.name} gold />)}
          </div>
        </Card>

        <Card>
          <CardHeader title="3. Additional Features" onEdit={() => navigate('/features')} />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {featList.length > 0
              ? featList.map(f => <Badge key={f.id} label={f.name} />)
              : <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: 12, color: '#6B7280' }}>No additional features selected.</span>}
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontFamily: '"Playfair Display", serif', fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 4 }}>4. Selected Package</div>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 13, fontWeight: 600, color: '#111827' }}>{pkgObj ? `${pkgObj.name} Package` : '—'}</div>
              </div>
              <EditBtn onClick={() => navigate('/deliverables-and-packages')} />
            </div>
          </Card>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontFamily: '"Playfair Display", serif', fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 4 }}>5. Budget Preference</div>
                <div style={{ fontFamily: '"Playfair Display", serif', fontSize: 16, fontWeight: 600, color: GOLD }}>{bdgObj?.label || '—'}</div>
              </div>
              <EditBtn onClick={() => navigate('/estimation')} />
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader title="6. Customer Information" onEdit={() => navigate('/customer-details')} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px 16px', fontFamily: 'Poppins, sans-serif', fontSize: 12 }}>
          {[['Full Name', c.fullName], ['Mobile Number', c.mobile], ['Email Address', c.email]].map(([k, v]) => (
            <div key={k}><div style={{ color: '#6B7280', marginBottom: 2 }}>{k}</div><div style={{ fontWeight: 600, color: '#111827' }}>{v || '—'}</div></div>
          ))}
        </div>
        {c.additionalNotes && (
          <div style={{ marginTop: 12, fontFamily: 'Poppins, sans-serif', fontSize: 12 }}>
            <div style={{ color: '#6B7280', marginBottom: 2 }}>Additional Notes</div>
            <div style={{ color: '#111827' }}>{c.additionalNotes}</div>
          </div>
        )}
      </Card>

      <div style={{ background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 12, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer' }}>
          <input type="checkbox" checked={confirmed} onChange={e => { setConfirmed(e.target.checked); if (e.target.checked) setError(''); }}
            style={{ width: 18, height: 18, marginTop: 2, accentColor: GOLD, flexShrink: 0 }} />
          <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: 13, color: '#111827' }}>
            I confirm that the information provided above is correct.
          </span>
        </label>
        {error && <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: 12, color: '#BA1A1A', margin: 0 }}>{error}</p>}
        <button onClick={handleSubmit} style={{ width: '100%', padding: '14px', borderRadius: 8, background: GOLD, color: '#FFFFFF', fontFamily: 'Poppins, sans-serif', fontSize: 14, fontWeight: 700, letterSpacing: '0.05em', border: 'none', cursor: 'pointer' }}>
          SUBMIT MY REQUIREMENTS
        </button>
      </div>

      <div style={{ borderTop: '1px solid #E5E7EB', padding: '20px 0 0' }}>
        <button style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '10px 20px', borderRadius: 8, background: '#FFFFFF', color: '#111827', fontFamily: 'Poppins, sans-serif', fontSize: 14, fontWeight: 500, border: '1px solid #E5E7EB', cursor: 'pointer' }}
          onClick={() => navigate('/customer-details')}>
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_back</span>
          Back
        </button>
      </div>
    </div>
  );
}
