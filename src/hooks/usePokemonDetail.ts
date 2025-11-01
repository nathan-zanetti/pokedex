'use client';

import { useCallback } from 'react';
import type { Pokemon } from '../lib/types';
import { usePokemon } from './usePokemon';

export function usePokemonDetail(id: number | string) {
  const fetcher = useCallback(async (): Promise<Pokemon | null> => {
    const res = await fetch(`/api/pokemon/${id}`); // poderíamos expor uma API route, mas como exemplo
    if (!res.ok) return null;
    return (await res.json()) as Pokemon;
  }, [id]);

  return usePokemon(fetcher);
}