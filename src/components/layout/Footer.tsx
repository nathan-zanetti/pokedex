export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>© {new Date().getFullYear()} Pokedex</span>
        <span style={{ color: 'var(--muted)' }}>Feito com Next.js 15 + TypeScript</span>
      </div>
    </footer>
  );
}