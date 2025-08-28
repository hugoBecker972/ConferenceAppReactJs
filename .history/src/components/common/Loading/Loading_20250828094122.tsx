import React from 'react';
import './Loading.css';

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  overlay?: boolean;
  className?: string;
}

export const Loading: React.FC<LoadingProps> = ({
  size = 'md',
  text,
  overlay = false,
  className = '',
}) => {
  const loadingClass = [
    'loading',
    `loading--${size}`,
    overlay ? 'loading--overlay' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={loadingClass} role="status" aria-label={text || 'Chargement en cours'}>
      <div className="loading__spinner">
        <div className="loading__spinner-circle"></div>
      </div>
      {text && (
        <p className="loading__text" aria-live="polite">
          {text}
        </p>
      )}
    </div>
  );
};
