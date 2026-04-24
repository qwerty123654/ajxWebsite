/* AJX — shared logo lockup.
   Bars copy the exact Signal Bars (06) implementation from
   preview/logo-modern.html: 6 bars, align-items flex-end,
   transform-origin bottom, fixed per-bar heights, 1.4s ease-in-out. */

function LogoBars({ height = 36, gap = 3, barWidth = 4, animated = true }) {
  const bars = [
    { h: '22%', d: 0.00 },
    { h: '52%', d: 0.12 },
    { h: '74%', d: 0.24 },
    { h: '100%', d: 0.36 },
    { h: '60%', d: 0.48 },
    { h: '35%', d: 0.60 },
  ];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap, height }}>
      {bars.map((b, i) => (
        <span key={i} style={{
          display: 'block', width: barWidth, background: 'var(--accent)',
          height: b.h,
          boxShadow: '0 0 8px rgba(138,0,255,0.8)',
          transformOrigin: 'bottom',
          animation: animated ? `ajxbar 1.4s ease-in-out ${b.d}s infinite` : 'none',
        }}/>
      ))}
    </div>
  );
}

function LogoSwiss({ size = 'md', showMeta = true, color = '#fff', rule = true }) {
  const wordSize = { sm: 28, md: 44, lg: 78 }[size] || 44;
  return (
    <div style={{ maxWidth: 340 }}>
      {rule && (
        <div style={{
          height: 1, background: 'var(--accent)', marginBottom: 10,
          boxShadow: '0 0 8px rgba(138,0,255,0.55)', width: size === 'sm' ? 48 : '100%'
        }}/>
      )}
      <div style={{
        fontFamily: "'Inter', sans-serif", fontWeight: 900,
        fontSize: wordSize, letterSpacing: '-0.04em', lineHeight: 0.9, color,
      }}>
        AJX<span style={{ color: 'var(--accent)' }}>.</span>
      </div>
      {showMeta && (
        <div style={{
          marginTop: 14, paddingTop: 12,
          borderTop: `1px solid ${color === '#fff' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)'}`,
          display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 14px',
          fontFamily: "'Inter', sans-serif", fontSize: 10, letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}>
          <b style={{ color: color === '#fff' ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.5)', fontWeight: 500 }}>Service</b>
          <span style={{ color, fontWeight: 500 }}>Audio · Light · Video</span>
          <b style={{ color: color === '#fff' ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.5)', fontWeight: 500 }}>Region</b>
          <span style={{ color, fontWeight: 500 }}>Aotearoa NZ</span>
          <b style={{ color: color === '#fff' ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.5)', fontWeight: 500 }}>NZBN</b>
          <span style={{ color, fontWeight: 500 }}>9429050187874</span>
        </div>
      )}
    </div>
  );
}

function AjxLogo({ variant = 'horizontal', animated = true }) {
  if (variant === 'nav') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <LogoBars height={28} gap={3} barWidth={3} animated={animated} />
        <div style={{
          fontFamily: "'Inter', sans-serif", fontWeight: 900, fontSize: 22,
          letterSpacing: '-0.04em', color: '#fff', lineHeight: 1,
        }}>
          AJX<span style={{ color: 'var(--accent)' }}>.</span>
        </div>
      </div>
    );
  }
  if (variant === 'hero') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        <LogoBars height={120} gap={6} barWidth={8} animated={animated} />
        <LogoSwiss size="lg" showMeta={true} />
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <LogoBars height={44} gap={3} barWidth={4} animated={animated} />
      <LogoSwiss size="md" showMeta={false} />
    </div>
  );
}

// inject keyframes once — copied verbatim from Signal Bars (06)
(function injectKeyframes() {
  if (document.getElementById('ajx-bar-keyframes')) return;
  const s = document.createElement('style');
  s.id = 'ajx-bar-keyframes';
  s.textContent = `
    @keyframes ajxbar {
      0%, 100% { transform: scaleY(0.4); transform-origin: bottom; }
      50%      { transform: scaleY(1);   transform-origin: bottom; }
    }
  `;
  document.head.appendChild(s);
})();

Object.assign(window, { AjxLogo, LogoBars, LogoSwiss });
