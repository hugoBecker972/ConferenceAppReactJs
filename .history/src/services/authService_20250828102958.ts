import api from './api';
import { User, ApiResponse } from '../types';

export const authService = {
  // Connexion utilisateur
  login: async (id: string, password: string): Promise<{ user: User; token: string }> => {
    try {
      const response = await api.post('/login', { id, password });
      const token = response.data.Token || response.data.token;
      
      if (!token) {
        throw new Error('Token non reçu');
      }
      
      // Créer un objet utilisateur basique avec les données disponibles
      const user: User = {
        id: id,
        password: '', // Ne pas stocker le mot de passe
        type: 'user' // Par défaut, on vérifiera le type avec isAdmin
      };
      
      // Stocker le token
      localStorage.setItem('authToken', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      // Vérifier si l'utilisateur est admin
      try {
        const adminResponse = await api.get('/isadmin');
        if (adminResponse.data.isAdmin) {
          user.type = 'admin';
          localStorage.setItem('user', JSON.stringify(user));
        }
      } catch (adminError) {
        console.log('Utilisateur standard');
      }
      
      return { user, token };
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      
      // Fallback pour tester l'application sans API
      const testUsers = [
        { id: 'admin@conference.fr', password: 'admin123', type: 'admin' },
        { id: 'user@conference.fr', password: 'user123', type: 'user' },
        { id: 'admin', password: 'admin', type: 'admin' },
        { id: 'user', password: 'user', type: 'user' }
      ];
      
      const testUser = testUsers.find(u => u.id === id && u.password === password);
      
      if (testUser) {
        const user: User = {
          id: testUser.id,
          password: '',
          type: testUser.type as 'user' | 'admin'
        };
        
        const token = 'test-token-' + Date.now();
        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(user));
        
        return { user, token };
      }
      
      throw new Error('Identifiants incorrects');
    }
  },

  // Déconnexion utilisateur
  logout: async (): Promise<void> => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    } finally {
      // Nettoyer le stockage local même en cas d'erreur
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
  },

  // Vérifier le token actuel
  verifyToken: async (): Promise<User | null> => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) return null;

      const response = await api.get('/auth/verify');
      return response.data.user;
    } catch (error) {
      console.error('Erreur lors de la vérification du token:', error);
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      return null;
    }
  },

  // Récupérer l'utilisateur depuis le stockage local
  getCurrentUser: (): User | null => {
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error('Erreur lors de la récupération de l\'utilisateur:', error);
      return null;
    }
  },

  // Vérifier si l'utilisateur est connecté
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('user');
    return !!(token && user);
  },
};
