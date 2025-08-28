import api from './api';
import { User, ApiResponse } from '../types';

export const userService = {
  // Récupérer tous les utilisateurs
  getAll: async (): Promise<User[]> => {
    try {
      const response = await api.get('/users');
      return response.data || [];
    } catch (error) {
      console.error('Erreur lors de la récupération des utilisateurs:', error);
      throw error;
    }
  },

  // Créer un nouvel utilisateur
  create: async (userData: { id: string; password: string; type?: string }): Promise<User> => {
    try {
      const response = await api.post('/signup', {
        id: userData.id,
        password: userData.password
      });
      return response.data.user || response.data;
    } catch (error) {
      console.error('Erreur lors de la création de l\'utilisateur:', error);
      throw error;
    }
  },

  // Changer le type d'un utilisateur
  changeType: async (id: string, newType: string): Promise<User> => {
    try {
      const response = await api.patch('/usertype', { newType }, {
        params: { id }
      });
      return response.data.user || response.data;
    } catch (error) {
      console.error(`Erreur lors du changement de type de l'utilisateur ${id}:`, error);
      throw error;
    }
  },

  // Supprimer un utilisateur
  deleteUser: async (id: string): Promise<void> => {
    try {
      await api.delete('/user', {
        params: { id }
      });
    } catch (error) {
      console.error(`Erreur lors de la suppression de l'utilisateur ${id}:`, error);
      throw error;
    }
  },

  // Promouvoir un utilisateur en admin
  promoteToAdmin: async (id: string): Promise<User> => {
    return userService.changeType(id, 'admin');
  },

  // Rétrograder un admin en utilisateur
  demoteToUser: async (id: string): Promise<User> => {
    return userService.changeType(id, 'user');
  }
};
