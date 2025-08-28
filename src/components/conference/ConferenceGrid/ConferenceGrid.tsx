import React from 'react';
import { Conference } from '../../../types';
import { ConferenceCard } from '../ConferenceCard';
import { Loading } from '../../common';
import './ConferenceGrid.css';

interface ConferenceGridProps {
  conferences: Conference[];
  loading?: boolean;
  showActions?: boolean;
  onEdit?: (conference: Conference) => void;
  onDelete?: (conference: Conference) => void;
  emptyMessage?: string;
}

export const ConferenceGrid: React.FC<ConferenceGridProps> = ({
  conferences,
  loading = false,
  showActions = false,
  onEdit,
  onDelete,
  emptyMessage = 'Aucune conférence trouvée',
}) => {
  if (loading) {
    return (
      <div className="conference-grid__loading">
        <Loading size="lg" text="Chargement des conférences..." />
      </div>
    );
  }

  if (conferences.length === 0) {
    return (
      <div className="conference-grid__empty">
        <div className="conference-grid__empty-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            <polyline points="3.27,6.96 12,12.01 20.73,6.96"></polyline>
            <line x1="12" y1="22.08" x2="12" y2="12"></line>
          </svg>
        </div>
        <h3 className="conference-grid__empty-title">
          {emptyMessage}
        </h3>
        <p className="conference-grid__empty-description">
          {showActions 
            ? 'Commencez par ajouter votre première conférence.'
            : 'Aucune conférence n\'est disponible pour le moment.'
          }
        </p>
      </div>
    );
  }

  return (
    <div className="conference-grid">
      {conferences.map((conference) => (
        <ConferenceCard
          key={conference.id}
          conference={conference}
          showActions={showActions}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
