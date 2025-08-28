import api from './api';
import { User, ApiResponse } from '../types';

export const userService = {
  // Récupérer tous les utilisateurs
  getAll: async (): Promise<User[]> => {
    try {
      const response = await api.get('/users');
      return response.data.data || response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des utilisateurs:', error);
      throw error;
    }
  },

  // Récupérer un utilisateur par ID
  getById: async (id: string): Promise<User> => {
    try {
      const response = await api.get(`/users/${id}`);
      return response.data.data || response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération de l'utilisateur ${id}:`, error);
      throw error;
    }
  },

  // Créer un nouvel utilisateur
  create: async (userData: Omit<User, 'id'>): Promise<User> => {
    try {
      const response = await api.post('/users', userData);
      return response.data.data || response.data;
    } catch (error) {
      console.error('Erreur lors de la création de l\'utilisateur:', error);
      throw error;
    }
  },

  // Mettre à jour un utilisateur
  update: async (id: string, userData: Partial<User>): Promise<User> => {
    try {
      const response = await api.put(`/users/${id}`, userData);
      return response.data.data || response.data;
    } catch (error) {
      console.error(`Erreur lors de la mise à jour de l'utilisateur ${id}:`, error);
      throw error;
    }
  },

  // Supprimer un utilisateur
  delete: async (id: string): Promise<void> => {
    try {
      await api.delete(`/users/${id}`);
    } catch (error) {
      console.error(`Erreur lors de la suppression de l'utilisateur ${id}:`, error);
      throw error;
    }
  },

  // Promouvoir un utilisateur en admin
  promoteToAdmin: async (id: string): Promise<User> => {
    try {
      const response = await api.patch(`/users/${id}/promote`, { type: 'admin' });
      return response.data.data || response.data;
    } catch (error) {
      console.error(`Erreur lors de la promotion de l'utilisateur ${id}:`, error);
      throw error;
    }
  },

  // Rétrograder un admin en utilisateur normal
  demoteToUser: async (id: string): Promise<User> => {
    try {
      const response = await api.patch(`/users/${id}/demote`, { type: 'user' });
      return response.data.data || response.data;
    } catch (error) {
      console.error(`Erreur lors de la rétrogradation de l'utilisateur ${id}:`, error);
      throw error;
    }
  },
};
