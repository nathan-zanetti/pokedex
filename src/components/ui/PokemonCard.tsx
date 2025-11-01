import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import type { PokemonCardProps } from '../../lib/types';
import { capitalize } from '../../lib/utils';
import TypeBadge from '../ui/TypeBadge';
import { GenericCard } from '../ui/GenericCard';

export default function PokemonCard({ pokemon, ...divProps }: PokemonCardProps) {
  return (
    <GenericCard
      data={pokemon}
      renderContent={(p) => (
        <>
          <div style={{ position: 'relative', width: '100%', aspectRatio: '1/1' }}>
            <Image
              src={p.image}
              alt={`Imagem oficial de ${p.name}`}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
              style={{ objectFit: 'contain' }}
              priority={p.id <= 12}
            />
          </div>
          <div className="card-title">
            <h3 style={{ margin: 0 }}>{capitalize(p.name)}</h3>
            <span style={{ color: 'var(--muted)', fontVariantNumeric: 'tabular-nums' }}>
              {p.number}
            </span>
          </div>
          <div className="badges">
            {p.types.map((t) => (
              <TypeBadge key={t} type={t} />
            ))}
          </div>
          <Link
            href={`/pokemon/${p.id}`}
            aria-label={`Ver detalhes de ${p.name}`}
            style={{ display: 'inline-block', marginTop: '.5rem', color: '#2563eb' }}
          >
            Ver detalhes →
          </Link>
        </>
      )}
      {...divProps}
    />
  );
}
