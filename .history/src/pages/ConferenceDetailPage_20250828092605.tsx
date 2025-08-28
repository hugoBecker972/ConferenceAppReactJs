import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useConference } from '../hooks/useConferences';
import { Loading, Card, CardBody } from '../components/common';
import './ConferenceDetailPage.css';

export const ConferenceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { conference, loading, error } = useConference(id || '');

  if (!id) {
    return <Navigate to="/" replace />;
  }

  if (loading) {
    return (
      <div className="conference-detail__loading">
        <Loading size="lg" text="Chargement de la conférence..." />
      </div>
    );
  }

  if (error || !conference) {
    return (
      <div className="conference-detail__error">
        <Card padding="lg">
          <CardBody>
            <div className="conference-detail__error-content">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <h2>Conférence introuvable</h2>
              <p>La conférence que vous recherchez n'existe pas ou n'est plus disponible.</p>
            </div>
          </CardBody>
        </Card>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('fr-FR', {
        weekday: 'long',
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

  // Application du thème personnalisé
  const customStyle = {
    '--theme-main-color': conference.design.mainColor,
    '--theme-second-color': conference.design.secondColor,
  } as React.CSSProperties;

  return (
    <div className="conference-detail" style={customStyle}>
      {/* Hero Section */}
      <div className="conference-detail__hero">
        {conference.img && (
          <div className="conference-detail__image-container">
            <img
              src={conference.img}
              alt={conference.title}
              className="conference-detail__image"
            />
            <div className="conference-detail__image-overlay" />
          </div>
        )}
        <div className="conference-detail__hero-content">
          <div className="container">
            <h1 className="conference-detail__title">{conference.title}</h1>
            <div className="conference-detail__meta">
              <time className="conference-detail__date">
                {formatDate(conference.date)}
              </time>
              {conference.duration && (
                <span className="conference-detail__duration">
                  Durée: {conference.duration}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="conference-detail__content">
        <div className="container">
          <div className="conference-detail__grid">
            {/* Main Content */}
            <div className="conference-detail__main">
              <Card padding="lg" className="conference-detail__description-card">
                <CardBody>
                  <h2 className="conference-detail__section-title">Description</h2>
                  <p className="conference-detail__description">
                    {conference.description}
                  </p>
                </CardBody>
              </Card>

              <Card padding="lg" className="conference-detail__content-card">
                <CardBody>
                  <h2 className="conference-detail__section-title">Contenu détaillé</h2>
                  <div 
                    className="conference-detail__content-text"
                    dangerouslySetInnerHTML={{ __html: conference.content }}
                  />
                </CardBody>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="conference-detail__sidebar">
              {/* Speakers */}
              {conference.speakers.length > 0 && (
                <Card padding="md" className="conference-detail__speakers-card">
                  <CardBody>
                    <h3 className="conference-detail__sidebar-title">
                      Intervenant{conference.speakers.length > 1 ? 's' : ''}
                    </h3>
                    <div className="conference-detail__speakers">
                      {conference.speakers.map((speaker, index) => (
                        <div key={index} className="conference-detail__speaker">
                          <div className="conference-detail__speaker-name">
                            {speaker.firstname} {speaker.lastname}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              )}

              {/* Stakeholders */}
              {conference.stakeholders.length > 0 && (
                <Card padding="md" className="conference-detail__stakeholders-card">
                  <CardBody>
                    <h3 className="conference-detail__sidebar-title">
                      Parties prenantes
                    </h3>
                    <div className="conference-detail__stakeholders">
                      {conference.stakeholders.map((stakeholder, index) => (
                        <div key={index} className="conference-detail__stakeholder">
                          {stakeholder.img && (
                            <img
                              src={stakeholder.img}
                              alt={`${stakeholder.firstname} ${stakeholder.lastname}`}
                              className="conference-detail__stakeholder-image"
                            />
                          )}
                          <div className="conference-detail__stakeholder-info">
                            <div className="conference-detail__stakeholder-name">
                              {stakeholder.firstname} {stakeholder.lastname}
                            </div>
                            {stakeholder.job && (
                              <div className="conference-detail__stakeholder-job">
                                {stakeholder.job}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              )}

              {/* Location */}
              {conference.osMap && (
                <Card padding="md" className="conference-detail__location-card">
                  <CardBody>
                    <h3 className="conference-detail__sidebar-title">Lieu</h3>
                    <div className="conference-detail__location">
                      {conference.osMap.addressl1 && (
                        <div>{conference.osMap.addressl1}</div>
                      )}
                      {conference.osMap.addressl2 && (
                        <div>{conference.osMap.addressl2}</div>
                      )}
                      {(conference.osMap.postalCode || conference.osMap.city) && (
                        <div>
                          {conference.osMap.postalCode} {conference.osMap.city}
                        </div>
                      )}
                    </div>

                    {/* Placeholder for map - OpenStreetMap integration would go here */}
                    {conference.osMap.coordinates && conference.osMap.coordinates.length >= 2 && (
                      <div className="conference-detail__map-placeholder">
                        <p>Carte interactive (coordonnées: {conference.osMap.coordinates.join(', ')})</p>
                        <small>Intégration OpenStreetMap à implémenter</small>
                      </div>
                    )}
                  </CardBody>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
