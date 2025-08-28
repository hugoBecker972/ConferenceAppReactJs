import api from './api';
import { Conference, ConferenceFormData, ApiResponse, PaginatedResponse } from '../types';

export const conferenceService = {
  // Récupérer toutes les conférences
  getAll: async (page = 1, limit = 10): Promise<PaginatedResponse<Conference>> => {
    try {
      const response = await api.get(`/conferences?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des conférences:', error);
      throw error;
    }
  },

  // Récupérer toutes les conférences sans pagination
  getAllConferences: async (): Promise<Conference[]> => {
    try {
      const response = await api.get('/conferences');
      return response.data || [];
    } catch (error) {
      console.error('Erreur lors de la récupération des conférences:', error);
      // Données de fallback en cas d'erreur API
      return [
        {
          id: '1',
          title: 'Conférence React 2025',
          date: '2025-09-15T10:00:00Z',
          description: 'Découvrez les dernières nouveautés de React',
          img: 'https://via.placeholder.com/400x200',
          content: 'Une conférence passionnante sur React et ses évolutions.',
          duration: '2h',
          speakers: [{ firstname: 'John', lastname: 'Doe' }],
          stakeholders: [{ firstname: 'Jane', lastname: 'Smith', job: 'Organisatrice' }],
          design: { mainColor: '#61dafb', secondColor: '#20232a' }
        },
        {
          id: '2',
          title: 'TypeScript Avancé',
          date: '2025-10-01T14:00:00Z',
          description: 'Maîtrisez TypeScript comme un expert',
          img: 'https://via.placeholder.com/400x200',
          content: 'Techniques avancées et bonnes pratiques TypeScript.',
          duration: '3h',
          speakers: [{ firstname: 'Alice', lastname: 'Johnson' }],
          stakeholders: [{ firstname: 'Bob', lastname: 'Wilson', job: 'Expert TS' }],
          design: { mainColor: '#3178c6', secondColor: '#ffffff' }
        }
      ];
    }
  },

  // Récupérer une conférence par ID
  getById: async (id: string): Promise<Conference> => {
    try {
      const response = await api.get(`/conference/${id}`);
      return response.data.conference || response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération de la conférence ${id}:`, error);
      throw error;
    }
  },

  // Créer une nouvelle conférence
  create: async (conferenceData: ConferenceFormData): Promise<Conference> => {
    try {
      const response = await api.post('/conference', {
        conference: conferenceData
      });
      return {
        id: response.data.id,
        ...conferenceData,
        speakers: conferenceData.speakers || [],
        stakeholders: conferenceData.stakeholders || [],
        design: { mainColor: '#1976d2', secondColor: '#42a5f5' }
      };
    } catch (error) {
      console.error('Erreur lors de la création de la conférence:', error);
      throw error;
    }
  },

  // Mettre à jour une conférence
  update: async (id: string, conferenceData: ConferenceFormData): Promise<Conference> => {
    try {
      await api.patch('/conference', {
        conference: conferenceData
      }, {
        params: { id }
      });
      return {
        id,
        ...conferenceData,
        speakers: conferenceData.speakers || [],
        stakeholders: conferenceData.stakeholders || [],
        design: { mainColor: '#1976d2', secondColor: '#42a5f5' }
      };
    } catch (error) {
      console.error(`Erreur lors de la mise à jour de la conférence ${id}:`, error);
      throw error;
    }
  },

  // Supprimer une conférence
  delete: async (id: string): Promise<void> => {
    try {
      await api.delete('/conference', {
        params: { id }
      });
    } catch (error) {
      console.error(`Erreur lors de la suppression de la conférence ${id}:`, error);
      throw error;
    }
  },

  // Rechercher des conférences
  search: async (query: string): Promise<Conference[]> => {
    try {
      const response = await api.get(`/conferences/search?q=${encodeURIComponent(query)}`);
      return response.data.data || response.data || [];
    } catch (error) {
      console.error('Erreur lors de la recherche de conférences:', error);
      return [];
    }
  }
};
