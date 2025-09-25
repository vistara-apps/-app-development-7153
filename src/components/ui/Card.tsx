import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'metrics';
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  variant = 'default'
}) => {
  return (
    <div
      className={clsx(
        'bg-surface rounded-lg shadow-card',
        variant === 'default' && 'p-6',
        variant === 'metrics' && 'p-4',
        className
      )}
    >
      {children}
    </div>
  );
};