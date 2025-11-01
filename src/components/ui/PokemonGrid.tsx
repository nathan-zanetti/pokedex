import React from 'react';
import type { Pokemon } from '../../lib/types';
import PokemonCard from './PokemonCard';

type Props = {
  pokemons: Pokemon[];
};

export default function PokemonGrid({ pokemons }: Props) {
  if (pokemons.length === 0) {
    return <div className="empty">Nenhum pokémon encontrado.</div>;
  }
  return (
    <div className="grid" role="list" aria-label="Lista de pokémons">
      {pokemons.map((p) => (
        <div role="listitem" key={p.id}>
          <PokemonCard pokemon={p} />
        </div>
      ))}
    </div>
  );
}