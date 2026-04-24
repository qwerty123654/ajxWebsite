function Nav() {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      height: 68, background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--hairline)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 32px', fontFamily: 'var(--font-body)'
    }}>
      <a href="#top" style={{ textDecoration: 'none' }}>
        <AjxLogo variant="nav" animated={true} />
      </a>
      <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
        {['Services', 'Work', 'About', 'Contact'].map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} style={{
            fontSize: 13, fontWeight: 500, color: 'var(--fg-1)',
            textDecoration: 'none', letterSpacing: '0.02em',
            fontFamily: 'var(--font-display)', textTransform: 'uppercase',
          }}>{l}</a>
        ))}
        <a href="#contact" style={{
          background: 'var(--accent)', color: '#fff', padding: '8px 16px',
          fontSize: 13, fontWeight: 600, textDecoration: 'none',
          borderRadius: 4, letterSpacing: '0.02em'
        }}>Get a quote</a>
      </div>
    </nav>
  );
}
window.Nav = Nav;
