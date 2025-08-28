import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Conference } from '../../../types';
import { Card, CardBody, CardFooter } from '../../common';
import './ConferenceCard.css';

interface ConferenceCardProps {
  conference: Conference;
  showActions?: boolean;
  onEdit?: (conference: Conference) => void;
  onDelete?: (conference: Conference) => void;
}

export const ConferenceCard: React.FC<ConferenceCardProps> = ({
  conference,
  showActions = false,
  onEdit,
  onDelete,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!showActions) {
      navigate(`/conference/${conference.id}`);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateString;
    }
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <Card
      className="conference-card"
      hover={!showActions}
      onClick={showActions ? undefined : handleClick}
      padding="sm"
    >
      <div className="conference-card__image-container">
        {conference.img ? (
          <img
            src={conference.img}
            alt={conference.title}
            className="conference-card__image"
            loading="lazy"
          />
        ) : (
          <div 
            className="conference-card__image-placeholder"
            style={{
              background: `linear-gradient(135deg, ${conference.design.mainColor}, ${conference.design.secondColor})`
            }}
          >
            <span className="conference-card__image-placeholder-text">
              {conference.title.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
      </div>

      <CardBody>
        <div className="conference-card__header">
          <h3 className="conference-card__title">
            {conference.title}
          </h3>
          <time className="conference-card__date">
            {formatDate(conference.date)}
          </time>
        </div>

        <p className="conference-card__description">
          {truncateText(conference.description, 120)}
        </p>

        <div className="conference-card__meta">
          {conference.duration && (
            <span className="conference-card__duration">
              Durée: {conference.duration}
            </span>
          )}
          
          {conference.speakers.length > 0 && (
            <div className="conference-card__speakers">
              <span className="conference-card__speakers-label">
                Intervenant{conference.speakers.length > 1 ? 's' : ''}:
              </span>
              <span className="conference-card__speakers-list">
                {conference.speakers
                  .map(speaker => `${speaker.firstname} ${speaker.lastname}`)
                  .join(', ')}
              </span>
            </div>
          )}
        </div>
      </CardBody>

      {showActions && (
        <CardFooter>
          <div className="conference-card__actions">
            <button
              className="conference-card__action conference-card__action--view"
              onClick={() => navigate(`/conference/${conference.id}`)}
            >
              Voir
            </button>
            {onEdit && (
              <button
                className="conference-card__action conference-card__action--edit"
                onClick={() => onEdit(conference)}
              >
                Modifier
              </button>
            )}
            {onDelete && (
              <button
                className="conference-card__action conference-card__action--delete"
                onClick={() => onDelete(conference)}
              >
                Supprimer
              </button>
            )}
          </div>
        </CardFooter>
      )}
    </Card>
  );
};
