function ContactBlock() {
  const [sent, setSent] = React.useState(false);
  const [form, setForm] = React.useState({ date: '', venue: '', pax: '', notes: '' });
  const submit = (e) => { e.preventDefault(); setSent(true); };

  const field = (label, key, placeholder, type = 'text') => (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span style={{
        fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.22em',
        textTransform: 'uppercase', color: 'var(--accent)'
      }}>{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={form[key]}
        onChange={e => setForm({ ...form, [key]: e.target.value })}
        style={{
          background: 'var(--bg-elev-1)', border: '1px solid var(--hairline-strong)',
          color: '#fff', padding: '12px 14px', fontSize: 14, borderRadius: 4,
          fontFamily: 'var(--font-body)', outline: 'none'
        }}
      />
    </label>
  );

  return (
    <section id="contact" style={{ background: '#000', padding: '128px 32px', borderTop: '1px solid var(--hairline)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 13, letterSpacing: '0.22em',
            textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 16
          }}>Get in touch</div>
          <h2 style={{ fontSize: 44, fontWeight: 700, letterSpacing: '-0.015em', margin: '0 0 24px' }}>
            Tell us the date.<br />We'll tell you if we can.
          </h2>
          <p style={{ color: 'var(--fg-2)', fontSize: 16, lineHeight: 1.6, margin: '0 0 40px', maxWidth: 440 }}>
            Send us the basics — date, venue, headcount, what you need. We'll come back with a quote inside 48 hours.
          </p>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg-1)', lineHeight: 2,
            borderTop: '1px solid var(--hairline)', paddingTop: 20
          }}>
            <div><span style={{ color: 'var(--fg-3)' }}>EMAIL&nbsp;&nbsp;&nbsp;&nbsp;</span>ajxproductionsax@gmail.com</div>
            <div><span style={{ color: 'var(--fg-3)' }}>PHONE&nbsp;&nbsp;&nbsp;&nbsp;</span>0204 762 113</div>
            <div><span style={{ color: 'var(--fg-3)' }}>ALT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>0290 430 0309</div>
            <div><span style={{ color: 'var(--fg-3)' }}>NZBN&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>9429050187874</div>
          </div>
        </div>
        <div style={{ border: '2px solid var(--accent)', padding: 32 }}>
          {sent ? (
            <div style={{ minHeight: 380, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 13, letterSpacing: '0.22em',
                textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 16
              }}>● MESSAGE RECEIVED</div>
              <h3 style={{ fontSize: 28, fontWeight: 700, margin: '0 0 12px' }}>Cheers — we'll be in touch.</h3>
              <p style={{ color: 'var(--fg-2)' }}>Reply usually within 48 hours. Check your spam just in case.</p>
              <button onClick={() => { setSent(false); setForm({ date: '', venue: '', pax: '', notes: '' }); }} style={{
                marginTop: 24, alignSelf: 'flex-start', background: 'transparent',
                color: '#fff', border: 0, padding: '10px 18px', fontSize: 13, fontWeight: 600,
                boxShadow: 'inset 0 0 0 1px var(--hairline-strong)', borderRadius: 4, cursor: 'pointer'
              }}>Send another</button>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {field('Event date', 'date', 'DD / MM / YYYY')}
              {field('Venue', 'venue', 'Name or address')}
              {field('Headcount', 'pax', 'Approx. pax')}
              {field('What do you need?', 'notes', 'Audio, lighting, video — all three?')}
              <button type="submit" style={{
                background: 'var(--accent)', color: '#fff', border: 0, padding: '14px 0',
                fontSize: 14, fontWeight: 600, borderRadius: 4, cursor: 'pointer',
                marginTop: 6, letterSpacing: '0.02em',
                boxShadow: '0 0 0 1px var(--accent), 0 0 18px rgba(138,0,255,0.35)'
              }}>Send inquiry →</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
window.ContactBlock = ContactBlock;
