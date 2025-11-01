import Link from 'next/link';

export default function Navigation() {
  return (
    <nav aria-label="Principal" style={{ display: 'flex', gap: '1rem' }}>
      <Link href="/">Início</Link>
      <Link href="/search">Busca</Link>
    </nav>
  );
}