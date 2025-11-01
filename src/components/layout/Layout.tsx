import type { Metadata } from 'next';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pokédex - 1ª Geração',
  description: 'Pokédex da primeira geração com Next.js 15 e TypeScript'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="light">
      <body>
        <Header />
        <main className="container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}