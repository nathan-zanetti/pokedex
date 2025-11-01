import fs from 'fs';
import path from 'path';
import Link from 'next/link';

interface Props { params: { id: string } | Promise<{ id: string }> }


export default async function PokemonPage({ params }: Props) {
  const { id: idStr } = await params;
  const id = Number(idStr);
  const file = path.join(process.cwd(), 'public', 'data', 'first-gen-pokemon.json');
  const raw = fs.readFileSync(file, 'utf-8');
  const pokemons = JSON.parse(raw) as Array<any>;
  const p = pokemons.find(x => x.id === id);

  if (!p) return <div>Pokémon não encontrado. <Link href="/">Voltar</Link></div>

  return (
    <section>
      <h1>{p.name[0].toUpperCase() + p.name.slice(1)}</h1>
      <img src={p.image} alt={p.name} style={{width:240,height:240,objectFit:'contain'}} />
      <p>#{String(p.id).padStart(3,'0')}</p>
      <p>Tipos: {p.types.join(', ')}</p>
      <Link href="/">Voltar</Link>
    </section>
  );
}
