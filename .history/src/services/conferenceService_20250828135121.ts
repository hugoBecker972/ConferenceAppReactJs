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
      
      // Vérifier si la réponse contient une erreur
      if (response.data.message && response.data.message.includes('error')) {
        throw new Error('API Error: ' + response.data.message);
      }
      
      // Convertir _id en id pour toutes les conférences
      const conferences = (response.data.Conference || response.data || []).map((conf: any) => ({
        ...conf,
        id: conf._id
      }));
      
      return conferences;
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
      // L'API retourne null pour /conference/{id}, utilisons /conferences et filtrons
      const response = await api.get('/conferences');
      const conferences = response.data || [];
      const conference = conferences.find((c: any) => c._id === id);
      
      if (conference) {
        // Convertir _id en id pour compatibilité avec notre interface
        return {
          ...conference,
          id: conference._id
        };
      }
      throw new Error('Conférence non trouvée');
    } catch (error) {
      console.error(`Erreur lors de la récupération de la conférence ${id}:`, error);
      
      // Données de fallback
      const fallbackConferences = [
        {
          id: '1',
          title: 'Conférence React 2025',
          date: '2025-09-15T10:00:00Z',
          description: 'Découvrez les dernières nouveautés de React et explorez les fonctionnalités avancées du framework le plus populaire.',
          img: 'https://via.placeholder.com/800x400/61dafb/ffffff?text=React+2025',
          content: `# Conférence React 2025

Cette conférence passionnante vous permettra de découvrir :

## Au programme :
- Les nouveautés de React 19
- Les Server Components en détail
- Optimisation des performances
- Les meilleures pratiques 2025

## Speakers :
Notre équipe d'experts vous accompagnera tout au long de cette journée exceptionnelle.

## Informations pratiques :
- Durée : 2 heures
- Niveau : Intermédiaire à Avancé
- Certificat de participation fourni`,
          duration: '2h',
          osMap: {
            addressl1: '123 Rue de la Tech',
            addressl2: 'Bâtiment Innovation',
            postalCode: '75001',
            city: 'Paris',
            coordinates: [2.3522, 48.8566]
          },
          speakers: [
            { firstname: 'John', lastname: 'Doe' },
            { firstname: 'Sarah', lastname: 'Connor' }
          ],
          stakeholders: [
            { firstname: 'Jane', lastname: 'Smith', job: 'Organisatrice', img: 'https://via.placeholder.com/150' }
          ],
          design: { mainColor: '#61dafb', secondColor: '#20232a' }
        },
        {
          id: '2',
          title: 'TypeScript Avancé',
          date: '2025-10-01T14:00:00Z',
          description: 'Maîtrisez TypeScript comme un expert avec des techniques avancées et des patterns professionnels.',
          img: 'https://via.placeholder.com/800x400/3178c6/ffffff?text=TypeScript+Avancé',
          content: `# TypeScript Avancé

Devenez un expert TypeScript avec cette formation intensive.

## Objectifs :
- Maîtriser les types avancés
- Comprendre les génériques complexes
- Utiliser les decorators
- Optimiser les performances

## Programme détaillé :
1. Types conditionnels et mappés
2. Inférence de types avancée
3. Métaprogrammation avec TypeScript
4. Intégration avec les frameworks modernes

## Prérequis :
- Connaissance de base de TypeScript
- Expérience en JavaScript ES6+`,
          duration: '3h',
          osMap: {
            addressl1: '456 Avenue du Code',
            addressl2: 'Centre de Formation',
            postalCode: '69000',
            city: 'Lyon',
            coordinates: [4.8357, 45.7640]
          },
          speakers: [
            { firstname: 'Alice', lastname: 'Johnson' },
            { firstname: 'Bob', lastname: 'Martin' }
          ],
          stakeholders: [
            { firstname: 'Bob', lastname: 'Wilson', job: 'Expert TypeScript', img: 'https://via.placeholder.com/150' }
          ],
          design: { mainColor: '#3178c6', secondColor: '#ffffff' }
        }
      ];
      
      const conference = fallbackConferences.find(c => c.id === id);
      if (conference) {
        return conference;
      }
      
      throw new Error('Conférence non trouvée');
    }
  },

  // Créer une nouvelle conférence
  create: async (conferenceData: ConferenceFormData): Promise<Conference> => {
    try {
      const response = await api.post('/conference', {
        conference: conferenceData
      });
      return response.data.conference || {
        id: response.data.id,
        ...conferenceData,
        speakers: conferenceData.speakers || [],
        stakeholders: conferenceData.stakeholders || [],
        design: { mainColor: '#1976d2', secondColor: '#42a5f5' }
      };
    } catch (error) {
      console.error('Erreur lors de la création de la conférence:', error);
      
      // Fallback pour la démo - simuler la création
      const newConference: Conference = {
        id: 'conf-' + Date.now(),
        ...conferenceData,
        speakers: conferenceData.speakers || [],
        stakeholders: conferenceData.stakeholders || [],
        design: { mainColor: '#1976d2', secondColor: '#42a5f5' }
      };
      
      console.log('Conférence créée en mode démo:', newConference);
      return newConference;
    }
  },

  // Mettre à jour une conférence
  update: async (id: string, conferenceData: ConferenceFormData): Promise<Conference> => {
    try {
      const response = await api.patch(`/conference?id=${id}`, {
        conference: conferenceData
      });
      return response.data.conference || {
        id,
        ...conferenceData,
        speakers: conferenceData.speakers || [],
        stakeholders: conferenceData.stakeholders || [],
        design: { mainColor: '#1976d2', secondColor: '#42a5f5' }
      };
    } catch (error) {
      console.error(`Erreur lors de la mise à jour de la conférence ${id}:`, error);
      
      // Fallback pour la démo
      const updatedConference: Conference = {
        id,
        ...conferenceData,
        speakers: conferenceData.speakers || [],
        stakeholders: conferenceData.stakeholders || [],
        design: { mainColor: '#1976d2', secondColor: '#42a5f5' }
      };
      
      console.log('Conférence mise à jour en mode démo:', updatedConference);
      return updatedConference;
    }
  },

  // Supprimer une conférence
  delete: async (id: string): Promise<void> => {
    try {
      // L'API ne supporte pas DELETE, simulons côté frontend
      console.warn(`Suppression simulée de la conférence ${id} - L'API ne supporte pas DELETE`);
      
      // Dans une vraie application, on contacterait l'admin de l'API
      // ou on utiliserait un endpoint différent
      throw new Error('La suppression de conférences n\'est pas supportée par l\'API actuelle');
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
