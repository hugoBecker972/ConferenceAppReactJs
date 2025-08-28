// Types pour les conférences
export interface Conference {
  id: string;
  title: string;
  date: string;
  description: string;
  img: string;
  content: string;
  duration?: string;
  osMap?: {
    addressl1?: string;
    addressl2?: string;
    postalCode?: string;
    city?: string;
    coordinates?: number[];
  };
  speakers: Speaker[];
  stakeholders: Stakeholder[];
  design: {
    mainColor: string;
    secondColor: string;
  };
}

export interface Speaker {
  firstname: string;
  lastname: string;
}

export interface Stakeholder {
  firstname: string;
  lastname: string;
  job?: string;
  img?: string;
}

// Types pour les utilisateurs
export interface User {
  id: string;
  password: string;
  type: 'user' | 'admin';
}

// Types pour l'authentification
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (id: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAdmin: boolean;
}

// Types pour les formulaires
export interface ConferenceFormData {
  title: string;
  date: string;
  description: string;
  img: string;
  content: string;
  duration?: string;
  addressl1?: string;
  addressl2?: string;
  postalCode?: string;
  city?: string;
  coordinates?: number[];
  speakers: Speaker[];
  stakeholders: Stakeholder[];
  mainColor: string;
  secondColor: string;
}

// Types pour les notifications
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

// Types pour l'API
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
