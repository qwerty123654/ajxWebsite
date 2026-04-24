function WorkTile({ title, meta, tag, tall }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative', background: 'var(--bg-elev-1)',
        border: '1px solid var(--hairline)',
        height: tall ? 480 : 320, overflow: 'hidden', cursor: 'pointer',
        transition: 'border-color 200ms var(--ease-out)',
        borderColor: hover ? 'var(--accent)' : 'var(--hairline)'
      }}>
      {/* placeholder imagery: layered radial "stage light" */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse at 40% 40%, rgba(138,0,255,${hover ? 0.55 : 0.28}), transparent 60%),
                     radial-gradient(ellipse at 75% 80%, rgba(255,43,91,${hover ? 0.3 : 0.15}), transparent 55%),
                     #0a0a0b`,
        transition: 'all 320ms var(--ease-out)'
      }} />
      {/* scanlines */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'repeating-linear-gradient(to bottom, rgba(255,255,255,0.03) 0 1px, transparent 1px 3px)'
      }} />
      {/* caption */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20 }}>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.22em',
          textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 8
        }}>{tag}</div>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em', color: '#fff' }}>{title}</div>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)', marginTop: 6
        }}>{meta}</div>
      </div>
      {hover && (
        <div style={{
          position: 'absolute', top: 16, right: 16,
          border: '1px solid #fff', color: '#fff', padding: '4px 10px',
          fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em'
        }}>VIEW →</div>
      )}
    </div>
  );
}

function WorkGrid() {
  return (
    <section id="work" style={{ background: '#000', padding: '0 32px 128px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 13, letterSpacing: '0.22em',
          textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 16
        }}>Recent work</div>
        <h2 style={{ fontSize: 44, fontWeight: 700, letterSpacing: '-0.015em', margin: '0 0 12px', maxWidth: 720 }}>
          Gigs we've rigged.
        </h2>
        <p style={{ color: 'var(--fg-2)', fontSize: 15, maxWidth: 560, margin: '0 0 56px' }}>
          A mixed bag — festivals, corporate, private. Placeholders here until we load in real photography.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 16 }}>
          <WorkTile tall title="Aurora Festival" meta="FEB 2025 · WELLINGTON · 3 DAY · 8,000 PAX" tag="Festival · Full AV" />
          <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: 16 }}>
            <WorkTile title="Civic Launch" meta="OCT 2025 · AUCKLAND · 400 PAX" tag="Corporate · Lighting" />
            <WorkTile title="Mangere Live" meta="JAN 2026 · SOUTH AKL · 1,200 PAX" tag="Concert · Audio + Video" />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          <WorkTile title="Kai + Kōrero" meta="MAR 2025 · TE WHANGANUI" tag="Gala · Audio" />
          <WorkTile title="Studio 9 Night" meta="APR 2025 · TAURANGA" tag="Club · Lighting" />
          <WorkTile title="Civic AGM" meta="JUL 2025 · CHRISTCHURCH" tag="Corporate · Full AV" />
        </div>
      </div>
    </section>
  );
}
window.WorkTile = WorkTile;
window.WorkGrid = WorkGrid;
