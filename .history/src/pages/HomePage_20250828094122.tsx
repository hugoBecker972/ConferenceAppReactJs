import React, { useState } from 'react';
import { useConferences } from '../hooks/useConferences';
import { useSearch } from '../hooks/useSearch';
import { ConferenceGrid } from '../components/conference';
import { Input } from '../components/common';
import './HomePage.css';

export const HomePage: React.FC = () => {
  const { conferences, loading, error } = useConferences();
  const [searchQuery, setSearchQuery] = useState('');
  
  const { filteredData: filteredConferences } = useSearch({
    data: conferences,
    searchFields: ['title', 'description'],
    initialQuery: searchQuery,
  });

  return (
    <div className="home-page">
      <div className="home-page__header">
        <h1 className="home-page__title">
          Découvrez nos conférences
        </h1>
        <p className="home-page__subtitle">
          Explorez notre collection de conférences enrichissantes et inspirantes
        </p>
      </div>

      <div className="home-page__search">
        <Input
          type="search"
          placeholder="Rechercher une conférence..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          }
          fullWidth
        />
      </div>

      {error && (
        <div className="home-page__error">
          <div className="home-page__error-content">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <p>Une erreur est survenue lors du chargement des conférences.</p>
          </div>
        </div>
      )}

      <div className="home-page__content">
        {searchQuery && (
          <div className="home-page__search-info">
            <p>
              {filteredConferences.length > 0 
                ? `${filteredConferences.length} conférence${filteredConferences.length > 1 ? 's' : ''} trouvée${filteredConferences.length > 1 ? 's' : ''} pour "${searchQuery}"`
                : `Aucune conférence trouvée pour "${searchQuery}"`
              }
            </p>
          </div>
        )}

        <ConferenceGrid
          conferences={filteredConferences}
          loading={loading}
          emptyMessage={
            searchQuery 
              ? `Aucune conférence ne correspond à votre recherche "${searchQuery}"`
              : 'Aucune conférence n\'est disponible pour le moment'
          }
        />
      </div>
    </div>
  );
};
