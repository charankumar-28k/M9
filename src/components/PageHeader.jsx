export const STEP_HEADINGS = {
  '/event-booking-experience': { heading: "Let's Create Your Memories",        sub: 'Tell us about your special occasion and photography requirements.' },
  '/services':                  { heading: 'What Services Are You Looking For?', sub: 'Choose the photography and videography services you need.' },
  '/features':                  { heading: 'Enhance Your Special Event',         sub: 'Add special features to make your memories even more memorable.' },
  '/deliverables-and-packages': { heading: 'Choose Your Deliverables',           sub: 'Select the experience that best matches your expectations.' },
  '/estimation':                { heading: 'Plan Your Photography Budget',       sub: 'Select your preferred investment range for your special occasion.' },
  '/customer-details':          { heading: 'Contact & Event Information',        sub: 'Share your details so our team can understand your requirements.' },
  '/requirements':              { heading: 'Review Your Requirements',           sub: 'Please review your selections before submitting your enquiry.' },
};

export default function PageHeader({ path }) {
  const info = STEP_HEADINGS[path];
  if (!info) return null;
  return (
    <div style={{ background: '#FFFFFF', borderBottom: '1px solid #E5E7EB', padding: '20px 32px 24px', textAlign: 'center' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <span style={{ width: 28, height: 28, borderRadius: '50%', background: '#F9FAFB', border: '1px solid #E5E7EB', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#B88846' }}>
          <span className="material-symbols-outlined" style={{ fontSize: 14 }}>photo_camera</span>
        </span>
        <span style={{ fontFamily: '"Great Vibes", cursive', fontSize: 28, color: '#111827', lineHeight: 1 }}>Memories 9</span>
      </div>
      <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#6B7280', marginBottom: 10 }}>Capture. Create. Cherish.</p>
      <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: 28, fontWeight: 700, color: '#111827', marginBottom: 6 }}>{info.heading}</h1>
      <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: 13, color: '#6B7280' }}>{info.sub}</p>
    </div>
  );
}
