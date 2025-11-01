import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container">
      <h1>Página não encontrada</h1>
      <p>Não encontramos o recurso solicitado.</p>
      <Link href="/">Voltar para a página inicial</Link>
    </div>
  );
}