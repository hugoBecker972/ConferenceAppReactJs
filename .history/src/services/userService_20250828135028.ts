import api from './api';
import { User } from '../types';

export const userService = {
  // Récupérer tous les utilisateurs
  getAll: async (): Promise<User[]> => {
    try {
      const response = await api.get('/users');
      
      // Convertir _id en id si nécessaire
      const users = (response.data.User || response.data || []).map((user: any) => ({
        ...user,
        id: user.id || user._id
      }));
      
      return users;
    } catch (error) {
      console.error('Erreur lors de la récupération des utilisateurs:', error);
      
      // Données de fallback pour la démo
      return [
        {
          id: 'admin@conference.fr',
          password: '',
          type: 'admin'
        },
        {
          id: 'user@conference.fr',
          password: '',
          type: 'user'
        },
        {
          id: 'speaker@conference.fr',
          password: '',
          type: 'user'
        },
        {
          id: 'moderator@conference.fr',
          password: '',
          type: 'user'
        }
      ];
    }
  },

  // Créer un nouvel utilisateur
  create: async (userData: { id: string; password: string; type?: string }): Promise<User> => {
    try {
      const response = await api.post('/signup', {
        id: userData.id,
        password: userData.password
      });
      return response.data.user;
    } catch (error) {
      console.error('Erreur lors de la création de l\'utilisateur:', error);
      
      // Fallback pour la démo
      const newUser: User = {
        id: userData.id,
        password: '',
        type: userData.type as 'user' | 'admin' || 'user'
      };
      
      console.log('Utilisateur créé en mode démo:', newUser);
      return newUser;
    }
  },

  // Changer le type d'un utilisateur
  changeType: async (id: string, newType: string): Promise<User> => {
    try {
      const response = await api.patch(`/usertype?id=${id}`, { 
        newType 
      });
      return response.data.user || {
        id: id,
        password: '',
        type: newType as 'user' | 'admin'
      };
    } catch (error) {
      console.error(`Erreur lors du changement de type de l'utilisateur ${id}:`, error);
      
      // Fallback pour la démo
      const updatedUser: User = {
        id: id,
        password: '',
        type: newType as 'user' | 'admin'
      };
      
      console.log('Type d\'utilisateur modifié en mode démo:', updatedUser);
      return updatedUser;
    }
  },

  // Supprimer un utilisateur
  deleteUser: async (id: string): Promise<void> => {
    try {
      await api.delete(`/user?id=${id}`);
    } catch (error) {
      console.error(`Erreur lors de la suppression de l'utilisateur ${id}:`, error);
      
      // Fallback pour la démo
      console.log('Utilisateur supprimé en mode démo:', id);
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
