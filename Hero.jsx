function Hero() {
  return (
    <section id="top" style={{
      position: 'relative', minHeight: '92vh', paddingTop: 68,
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      overflow: 'hidden', background: '#000'
    }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 70% 20%, rgba(138,0,255,0.25), transparent 55%)'
      }} />
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1,
        background: 'repeating-linear-gradient(to bottom, rgba(255,255,255,0.025) 0 1px, transparent 1px 4px)'
      }} />

      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 2, width: '100%' }}>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--accent)',
          letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: 36
        }}>AV for events · Aotearoa NZ</div>

        <div style={{ marginBottom: 48 }}>
          <AjxLogo variant="hero" animated={true} />
        </div>

        <h1 style={{
          fontSize: 'clamp(44px, 6vw, 80px)', fontWeight: 800,
          letterSpacing: '-0.02em', lineHeight: 1.02, margin: '0 0 24px',
          maxWidth: 900, color: '#fff'
        }}>Audio. Lighting. Video.</h1>

        <p style={{
          fontSize: 18, color: 'var(--fg-2)', lineHeight: 1.55,
          margin: '0 0 40px', maxWidth: 580
        }}>We handle sound, lighting, and video for events across New Zealand. Small crew, proper gear. We turn up on time.</p>

        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <a href="#contact" style={{
            background: 'var(--accent)', color: '#fff', padding: '14px 26px',
            fontSize: 15, fontWeight: 600, textDecoration: 'none',
            borderRadius: 4, boxShadow: '0 0 0 1px var(--accent), 0 0 22px rgba(138,0,255,0.4)'
          }}>Get a quote</a>
          <a href="#work" style={{
            background: 'transparent', color: '#fff', padding: '14px 26px',
            fontSize: 15, fontWeight: 600, textDecoration: 'none',
            borderRadius: 4, boxShadow: 'inset 0 0 0 1px var(--hairline-strong)'
          }}>Recent work</a>
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: 20, left: 32, right: 32, zIndex: 2,
        display: 'flex', justifyContent: 'space-between',
        fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)'
      }}>
        <span>NZBN · 9429050187874</span>
        <span style={{ color: '#ff2b5b' }}>● BOOKING 2026</span>
      </div>
    </section>
  );
}
window.Hero = Hero;
