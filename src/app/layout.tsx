import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Pokédex',
  description: 'Pokedex exercise - Next.js 15 + TypeScript'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header style={{padding:16, borderBottom:'1px solid #eee'}}>
          <nav>
            <Link href="/">Home</Link> | <Link href="/search">Search</Link>
          </nav>
        </header>
        <main style={{padding:16}}>{children}</main>
      </body>
    </html>
  );
}
