import React, { useState } from 'react';
import { useConferences } from '../hooks/useConferences';
import { useSearch } from '../hooks/useSearch';
import { useNotification } from '../contexts/NotificationContext';
import { ConferenceGrid } from '../components/conference';
import { Button, Input, Modal, ModalFooter } from '../components/common';
import { ConferenceForm } from '../components/admin/ConferenceForm';
import { Conference, ConferenceFormData } from '../types';
import { conferenceService } from '../services/conferenceService';
import './AdminConferencesPage.css';

export const AdminConferencesPage: React.FC = () => {
  const { conferences, loading, refetch } = useConferences();
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingConference, setEditingConference] = useState<Conference | null>(null);
  const [deleteConfirmation, setDeleteConfirmation] = useState<Conference | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  const { showSuccess, showError } = useNotification();

  const { filteredData: filteredConferences } = useSearch({
    data: conferences,
    searchFields: ['title', 'description'],
    initialQuery: searchQuery,
  });

  const handleCreateConference = () => {
    setEditingConference(null);
    setIsModalOpen(true);
  };

  const handleEditConference = (conference: Conference) => {
    setEditingConference(conference);
    setIsModalOpen(true);
  };

  const handleDeleteConference = (conference: Conference) => {
    setDeleteConfirmation(conference);
  };

  const handleFormSubmit = async (formData: ConferenceFormData) => {
    setFormLoading(true);
    
    try {
      if (editingConference) {
        // Modification
        await conferenceService.update(editingConference.id, formData);
        showSuccess('Conférence modifiée avec succès');
      } else {
        // Création
        await conferenceService.create(formData);
        showSuccess('Conférence créée avec succès');
      }
      
      setIsModalOpen(false);
      refetch();
    } catch (error) {
      console.error('Erreur lors de la soumission du formulaire:', error);
      showError('Une erreur est survenue');
    } finally {
      setFormLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteConfirmation) return;

    try {
      await conferenceService.delete(deleteConfirmation.id);
      showSuccess('Conférence supprimée avec succès');
      setDeleteConfirmation(null);
      refetch();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      showError('Une erreur est survenue lors de la suppression');
    }
  };

  const cancelDelete = () => {
    setDeleteConfirmation(null);
  };

  return (
    <div className="admin-conferences">
      <div className="admin-conferences__header">
        <div className="admin-conferences__title-section">
          <h1 className="admin-conferences__title">
            Administration des conférences
          </h1>
          <p className="admin-conferences__subtitle">
            Gérez les conférences : créer, modifier et supprimer
          </p>
        </div>
        
        <Button
          variant="primary"
          onClick={handleCreateConference}
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          }
        >
          Nouvelle conférence
        </Button>
      </div>

      <div className="admin-conferences__toolbar">
        <div className="admin-conferences__search">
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
          />
        </div>

        <div className="admin-conferences__stats">
          <span className="admin-conferences__stat">
            {filteredConferences.length} conférence{filteredConferences.length > 1 ? 's' : ''}
            {searchQuery && ` trouvée${filteredConferences.length > 1 ? 's' : ''}`}
          </span>
        </div>
      </div>

      <div className="admin-conferences__content">
        <ConferenceGrid
          conferences={filteredConferences}
          loading={loading}
          showActions
          onEdit={handleEditConference}
          onDelete={handleDeleteConference}
          emptyMessage={
            searchQuery 
              ? `Aucune conférence ne correspond à "${searchQuery}"`
              : 'Aucune conférence créée pour le moment'
          }
        />
      </div>

      {/* Modal de création/modification */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingConference ? 'Modifier la conférence' : 'Nouvelle conférence'}
        size="lg"
      >
        <ConferenceForm
          conference={editingConference}
          onSubmit={handleFormSubmit}
          loading={formLoading}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>

      {/* Modal de confirmation de suppression */}
      <Modal
        isOpen={!!deleteConfirmation}
        onClose={cancelDelete}
        title="Confirmer la suppression"
        size="sm"
      >
        {deleteConfirmation && (
          <>
            <p>
              Êtes-vous sûr de vouloir supprimer la conférence{' '}
              <strong>"{deleteConfirmation.title}"</strong> ?
            </p>
            <p className="admin-conferences__delete-warning">
              Cette action est irréversible.
            </p>
            
            <ModalFooter>
              <Button variant="secondary" onClick={cancelDelete}>
                Annuler
              </Button>
              <Button variant="danger" onClick={confirmDelete}>
                Supprimer
              </Button>
            </ModalFooter>
          </>
        )}
      </Modal>
    </div>
  );
};
