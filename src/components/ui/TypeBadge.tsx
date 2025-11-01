import React from 'react';
import { PokemonType } from '../../lib/types';
import { TYPE_COLORS } from '../../lib/constants';

type Props = {
  type: PokemonType;
};

export default function TypeBadge({ type }: Props) {
  const color = TYPE_COLORS[type];
  return (
    <span
      aria-label={`Tipo ${type}`}
      style={{
        backgroundColor: color,
        color: 'white',
        padding: '0.25rem 0.5rem',
        borderRadius: '999px',
        fontSize: '0.8rem',
        textTransform: 'capitalize'
      }}
    >
      {type}
    </span>
  );
}