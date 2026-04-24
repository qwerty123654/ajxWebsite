function Footer() {
  return (
    <footer style={{
      background: '#000', borderTop: '1px solid var(--hairline)',
      padding: '48px 32px 32px', color: 'var(--fg-3)'
    }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24 }}>
        <div>
          <AjxLogo variant="horizontal" animated={true} />
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, marginTop: 18, lineHeight: 1.7
          }}>
            © 2026 AJX Productions · Aotearoa NZ<br />
            NZBN 9429050187874
          </div>
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.22em',
          textTransform: 'uppercase', color: 'var(--fg-3)'
        }}>
          Audio · Lighting · Video
        </div>
      </div>
    </footer>
  );
}
window.Footer = Footer;
