'use client';

import React from 'react';

interface GenericCardProps<T> extends React.ComponentProps<'div'> {
  data: T;
  renderContent: (item: T) => React.ReactNode;
  onClickItem?: (item: T) => void;
}

export function GenericCard<T>({ data, renderContent, onClickItem, className, ...rest }: GenericCardProps<T>) {
  return (
    <div
      className={['card', className].filter(Boolean).join(' ')}
      onClick={() => onClickItem?.(data)}
      role={onClickItem ? 'button' : undefined}
      {...rest}
    >
      {renderContent(data)}
    </div>
  );
}