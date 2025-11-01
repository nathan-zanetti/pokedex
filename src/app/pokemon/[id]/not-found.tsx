import Link from 'next/link';

export default function PokemonNotFound() {
  return (
    <div className="container">
      <h1>Pokémon não encontrado</h1>
      <p>Verifique o ID informado.</p>
      <Link href="/">Voltar para a página inicial</Link>
    </div>
  );
}