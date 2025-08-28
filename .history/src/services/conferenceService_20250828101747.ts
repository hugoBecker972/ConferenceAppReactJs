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
      throw error;
    }
  },
    } catch (error) {
      console.error('Erreur lors de la récupération des conférences:', error);
      throw error;
    }
  },

  // Récupérer une conférence par ID
  getById: async (id: string): Promise<Conference> => {
    try {
      const response = await api.get(`/conferences/${id}`);
      return response.data.data || response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération de la conférence ${id}:`, error);
      throw error;
    }
  },

  // Créer une nouvelle conférence
  create: async (conferenceData: ConferenceFormData): Promise<Conference> => {
    try {
      const formattedData = {
        ...conferenceData,
        osMap: {
          addressl1: conferenceData.addressl1,
          addressl2: conferenceData.addressl2,
          postalCode: conferenceData.postalCode,
          city: conferenceData.city,
          coordinates: conferenceData.coordinates,
        },
        design: {
          mainColor: conferenceData.mainColor,
          secondColor: conferenceData.secondColor,
        },
      };

      const response = await api.post('/conferences', formattedData);
      return response.data.data || response.data;
    } catch (error) {
      console.error('Erreur lors de la création de la conférence:', error);
      throw error;
    }
  },

  // Mettre à jour une conférence
  update: async (id: string, conferenceData: ConferenceFormData): Promise<Conference> => {
    try {
      const formattedData = {
        ...conferenceData,
        osMap: {
          addressl1: conferenceData.addressl1,
          addressl2: conferenceData.addressl2,
          postalCode: conferenceData.postalCode,
          city: conferenceData.city,
          coordinates: conferenceData.coordinates,
        },
        design: {
          mainColor: conferenceData.mainColor,
          secondColor: conferenceData.secondColor,
        },
      };

      const response = await api.put(`/conferences/${id}`, formattedData);
      return response.data.data || response.data;
    } catch (error) {
      console.error(`Erreur lors de la mise à jour de la conférence ${id}:`, error);
      throw error;
    }
  },

  // Supprimer une conférence
  delete: async (id: string): Promise<void> => {
    try {
      await api.delete(`/conferences/${id}`);
    } catch (error) {
      console.error(`Erreur lors de la suppression de la conférence ${id}:`, error);
      throw error;
    }
  },

  // Rechercher des conférences
  search: async (query: string): Promise<Conference[]> => {
    try {
      const response = await api.get(`/conferences/search?q=${encodeURIComponent(query)}`);
      return response.data.data || response.data;
    } catch (error) {
      console.error('Erreur lors de la recherche de conférences:', error);
      throw error;
    }
  },
};
