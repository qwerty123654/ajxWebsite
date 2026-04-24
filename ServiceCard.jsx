function ServiceCard({ icon, eyebrow, title, body, specs }) {
  return (
    <div style={{
      background: 'var(--bg-elev-1)', border: '1px solid var(--hairline)',
      padding: 28, position: 'relative'
    }}>
      <div style={{
        width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: '1px solid var(--accent)', marginBottom: 20, color: 'var(--accent)'
      }}>
        <i data-lucide={icon} style={{ width: 22, height: 22 }}></i>
      </div>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.22em',
        textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 10
      }}>{eyebrow}</div>
      <h3 style={{
        fontSize: 26, fontWeight: 700, letterSpacing: '-0.01em',
        margin: '0 0 12px', color: 'var(--fg-1)'
      }}>{title}</h3>
      <p style={{ fontSize: 14, color: 'var(--fg-2)', lineHeight: 1.6, margin: '0 0 20px' }}>{body}</p>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)',
        borderTop: '1px solid var(--hairline)', paddingTop: 14, lineHeight: 1.7
      }}>
        {specs.map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'baseline' }}>
            <span style={{ flexShrink: 0 }}>{k}</span>
            <span style={{ color: 'var(--fg-1)', textAlign: 'right', minWidth: 0 }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Services() {
  return (
    <section id="services" style={{ background: '#000', padding: '128px 32px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 13, letterSpacing: '0.22em',
          textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 16
        }}>What we do</div>
        <h2 style={{ fontSize: 44, fontWeight: 700, letterSpacing: '-0.015em', margin: '0 0 56px', maxWidth: 720 }}>
          Three things. We do them well.
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          <ServiceCard
            icon="volume-2"
            eyebrow="Service 01"
            title="Audio"
            body="Front of house, monitors, broadcast. Clean mixes for rooms from 200 to 2,000."
            specs={[['CONSOLES', 'SQ-6 · DLive'], ['PA', 'L-Acoustics · d&b'], ['MICS', 'Shure · Sennheiser']]} />
          <ServiceCard
            icon="lightbulb"
            eyebrow="Service 02"
            title="Lighting"
            body="Rigs for concerts, corporate, weddings. Moving heads, wash, haze, control."
            specs={[['DESK', 'Avolites · MA3'], ['FIXTURES', '24× movers · 12× wash'], ['ATMOS', 'Haze · low smoke']]} />
          <ServiceCard
            icon="video"
            eyebrow="Service 03"
            title="Video"
            body="Multi-cam switching, projection, LED walls, live stream when it's needed."
            specs={[['SWITCH', '4K · ATEM'], ['PROJ', '2× 10k laser'], ['LED', 'Modular panel']]} />
        </div>
      </div>
    </section>
  );
}
window.ServiceCard = ServiceCard;
window.Services = Services;
