import { FIRST_GEN_LIMIT, OFFICIAL_ARTWORK_BASE } from './constants';
import type { PokeApiListResponse, PokeApiPokemon, Pokemon } from './types';

type FetchOptions = { revalidate?: number };

export async function getFirstGenPokemon(options: FetchOptions = {}): Promise<Pokemon[]> {
  const { revalidate = 60 * 60 * 24 } = options; // 24h
  const listRes = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${FIRST_GEN_LIMIT}&offset=0`,
    { next: { revalidate } }
  );
  if (!listRes.ok) {
    throw new Error('Falha ao buscar lista de pokémons');
  }
  const data = (await listRes.json()) as PokeApiListResponse;

  const detailPromises = data.results.map(async (item, idx) => {
    const id = idx + 1;
    const detailRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
      next: { revalidate }
    });
    if (!detailRes.ok) throw new Error(`Falha ao buscar pokemon ${id}`);
    const detail = (await detailRes.json()) as PokeApiPokemon;
    return mapApiToDomain(detail);
  });

  const results = await Promise.all(detailPromises);
  return results;
}

export async function getPokemonById(id: string | number): Promise<Pokemon | null> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
    cache: 'no-store'
  });
  if (!res.ok) return null;
  const detail = (await res.json()) as PokeApiPokemon;
  return mapApiToDomain(detail);
}

function mapApiToDomain(p: PokeApiPokemon): Pokemon {
  const image =
    p.sprites.other?.['official-artwork']?.front_default ??
    `${OFFICIAL_ARTWORK_BASE}/${p.id}.png`;
  const types = p.types
    .sort((a, b) => a.slot - b.slot)
    .map((t) => t.type.name);

  return {
    id: p.id,
    name: p.name,
    number: '#' + String(p.id).padStart(3, '0'),
    types: types as Pokemon['types'],
    image
  };
}