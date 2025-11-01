import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getPokemonById } from '../../lib/pokemon-api';
import { capitalize } from '../../lib/utils';
import TypeBadge from '../../components/ui/TypeBadge';
import type { Metadata } from 'next';

type PageProps = {
  params: { id: string };
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = params;
    if (!id) return { title: 'Pokémon não encontrado' };

    const pokemon = await getPokemonById(id);
    if (!pokemon) return { title: 'Pokémon não encontrado' };

  const title = `${capitalize(pokemon.name)} (${pokemon.number}) - Pokédex`;
  const description = `Detalhes de ${capitalize(pokemon.name)}: tipos ${pokemon.types.join(', ')}.`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: pokemon.image }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [pokemon.image]
    }
  };
}

export const dynamic = 'force-dynamic';

export default async function PokemonPage({ params }: PageProps) {
  const { id } = params;
  const pokemon = await getPokemonById(id);

  if (!pokemon) return notFound();

  return (
    <section>
      <Link href="/" aria-label="Voltar para a listagem">← Voltar</Link>
      <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr', marginTop: '1rem' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: 480, aspectRatio: '1/1' }}>
          <Image
            src={pokemon.image}
            alt={`Imagem oficial de ${pokemon.name}`}
            fill
            sizes="(max-width: 768px) 90vw, 480px"
            style={{ objectFit: 'contain' }}
            priority
          />
        </div>
        <div>
          <h1 style={{ marginBottom: '.25rem' }}>
            {capitalize(pokemon.name)} <small style={{ color: 'var(--muted)' }}>{pokemon.number}</small>
          </h1>
          <div className="badges">
            {pokemon.types.map((t) => (
              <TypeBadge key={t} type={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}