'use client';
import Link from 'next/link';
import PokemonGrid from '../components/ui/PokemonGrid';
import { POKEMON_TYPES } from '../lib/constants';
import { getFirstGenPokemon } from '../lib/pokemon-api';
import { capitalize } from '../lib/utils';
import React from 'react';

export const revalidate = 60 * 60 * 24; 

export default async function HomePage() {
  const pokemons = await getFirstGenPokemon({ revalidate });

  return (
    <section>
      <h1>Pokedex</h1>
      <FiltersClient pokemons={pokemons} />
      <p style={{ color: 'var(--muted)' }}>
        Dica: Você também pode compartilhar buscas pela página <a href="/search">/search</a>.
      </p>
    </section>
  );
}


function filterBy(pokemons: Awaited<ReturnType<typeof getFirstGenPokemon>>, name: string, type: string) {
  const n = name.trim().toLowerCase();
  const t = type.trim().toLowerCase();
  return pokemons.filter((p) => {
    const matchesName = n ? p.name.includes(n) : true;
    const matchesType = t ? p.types.includes(t as any) : true;
    return matchesName && matchesType;
  });
}

function Controls({
  name,
  type,
  setName,
  setType,
  onClear
}: {
  name: string; type: string;
  setName: (s: string) => void; setType: (s: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="controls" role="region" aria-label="Controles de busca e filtro">
      <label style={{ display: 'grid', gap: '.25rem' }}>
        <span>Buscar por nome</span>
        <input
          type="text"
          placeholder="ex.: bulbasaur"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Buscar por nome"
        />
      </label>

      <label style={{ display: 'grid', gap: '.25rem' }}>
        <span>Filtrar por tipo</span>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          aria-label="Filtrar por tipo"
        >
          <option value="">Todos</option>
          {POKEMON_TYPES.map((t) => (
            <option key={t} value={t}>
              {capitalize(t)}
            </option>
          ))}
        </select>
      </label>

      <div style={{ display: 'flex', gap: '.5rem' }}>
        <Link
          href="/search"
          className="button"
          style={{ alignSelf: 'end', padding: '.6rem .8rem', border: '1px solid var(--border)', borderRadius: '.5rem' }}
        >
          Ir para search
        </Link>
        <button onClick={onClear} style={{ alignSelf: 'end' }}>Limpar</button>
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
function FiltersClient({ pokemons }: { pokemons: Awaited<ReturnType<typeof getFirstGenPokemon>> }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('');

  const filtered = useMemo(() => filterBy(pokemons, name, type), [pokemons, name, type]);

  return (
    <>
      <Controls name={name} type={type} setName={setName} setType={setType} onClear={() => { setName(''); setType(''); }} />
      <PokemonGrid pokemons={filtered} />
    </>
  );
}