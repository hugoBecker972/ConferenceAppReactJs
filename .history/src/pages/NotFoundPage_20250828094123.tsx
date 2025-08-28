import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, CardBody } from '../components/common';
import './NotFoundPage.css';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="not-found">
      <Card className="not-found__card" padding="lg" shadow="lg">
        <CardBody>
          <div className="not-found__content">
            <div className="not-found__icon">
              <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
                <line x1="9" y1="9" x2="15" y2="15"></line>
                <line x1="15" y1="9" x2="9" y2="15"></line>
              </svg>
            </div>
            
            <h1 className="not-found__title">404</h1>
            <h2 className="not-found__subtitle">Page non trouvée</h2>
            <p className="not-found__description">
              Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
            </p>
            
            <div className="not-found__actions">
              <Link to="/" className="not-found__link">
                <Button variant="primary" size="lg" fullWidth>
                  Retour à l'accueil
                </Button>
              </Link>
              <Button 
                variant="ghost" 
                size="lg"
                onClick={() => window.history.back()}
                fullWidth
              >
                Page précédente
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};
