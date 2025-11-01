export type PokemonType =
  | 'normal' | 'fire' | 'water' | 'electric' | 'grass' | 'ice'
  | 'fighting' | 'poison' | 'ground' | 'flying' | 'psychic'
  | 'bug' | 'rock' | 'ghost' | 'dragon' | 'dark' | 'steel' | 'fairy';

export interface Pokemon {
  id: number;
  name: string;          // lowercase from API
  number: string;        // #001
  types: PokemonType[];
  image: string;         // official artwork
}

export interface PokeApiListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{ name: string; url: string }>;
}

export interface PokeApiPokemon {
  id: number;
  name: string;
  types: Array<{ slot: number; type: { name: PokemonType; url: string } }>;
  sprites: {
    other?: {
      ['official-artwork']?: { front_default: string | null };
    };
  };
}

// Tipos utilitários de páginas (como no enunciado)
export type PokemonCardProps = React.ComponentProps<'div'> & {
  pokemon: Pokemon;
};

// Notar: no App Router os params não são Promises por padrão,
// mas mantemos essa interface para demonstrar o uso proposto.
export type PokemonPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};