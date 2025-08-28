# Application React de Gestion de Conférences

Une application React complète pour la consultation et gestion de conférences, avec authentification et système d'administration.

## 🚀 Fonctionnalités

### Pages Publiques
- **Page d'accueil** : Liste de toutes les conférences avec recherche
- **Détail conférence** : Affichage complet des informations avec thème personnalisé
- **Page de connexion** : Authentification avec gestion des erreurs

### Administration (Réservé aux administrateurs)
- **Gestion des conférences** : CRUD complet avec formulaires modaux
- **Gestion des utilisateurs** : Promotion/rétrogradation des rôles

## 🛠️ Technologies Utilisées

- **React 19** avec hooks modernes (useState, useEffect, useContext)
- **TypeScript** pour la sécurité des types
- **React Router v6** pour la navigation
- **Vite** comme bundler
- **Context API** pour la gestion d'état global
- **Axios** pour les appels API
- **CSS Modules** pour le styling

## 📁 Structure du Projet

```
src/
├── components/
│   ├── common/          # Composants réutilisables
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Card/
│   │   ├── Modal/
│   │   ├── Toast/
│   │   └── Loading/
│   ├── conference/      # Composants de conférence
│   │   ├── ConferenceCard/
│   │   └── ConferenceGrid/
│   ├── admin/          # Composants d'administration
│   │   └── ConferenceForm/
│   ├── auth/           # Composants d'authentification
│   │   └── ProtectedRoute/
│   └── Layout/         # Layout principal
├── contexts/           # Contexts React
│   ├── AuthContext.tsx
│   └── NotificationContext.tsx
├── hooks/              # Hooks personnalisés
│   ├── useConferences.ts
│   ├── useLoading.ts
│   └── useSearch.ts
├── pages/              # Pages de l'application
│   ├── HomePage.tsx
│   ├── ConferenceDetailPage.tsx
│   ├── LoginPage.tsx
│   ├── AdminConferencesPage.tsx
│   ├── AdminUsersPage.tsx
│   └── NotFoundPage.tsx
├── services/           # Services API
│   ├── api.ts
│   ├── authService.ts
│   ├── conferenceService.ts
│   └── userService.ts
├── types/              # Types TypeScript
│   └── index.ts
├── styles/             # Styles globaux
│   └── globals.css
└── utils/              # Utilitaires
```

## 🔧 Installation et Démarrage

1. **Cloner le repository**
   ```bash
   git clone <url-du-repository>
   cd App_React_TP
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Démarrer le serveur de développement**
   ```bash
   npm run dev
   ```

4. **Accéder à l'application**
   Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur

## 🔑 Comptes de Démonstration

### Administrateur
- **Identifiant** : `admin`
- **Mot de passe** : `admin`

### Utilisateur
- **Identifiant** : `user`
- **Mot de passe** : `user`

## 🌐 API Backend

L'application est configurée pour communiquer avec une API REST sur `http://localhost:4555`.

### Structure des Données

#### Conférence
```typescript
{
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
  speakers: {
    firstname: string;
    lastname: string;
  }[];
  stakeholders: {
    firstname: string;
    lastname: string;
    job?: string;
    img?: string;
  }[];
  design: {
    mainColor: string;
    secondColor: string;
  };
}
```

#### Utilisateur
```typescript
{
  id: string;
  password: string;
  type: 'user' | 'admin';
}
```

## ✨ Fonctionnalités Avancées

### Thématisation Dynamique
- Chaque conférence applique ses couleurs personnalisées sur la page de détail
- Dégradés automatiques basés sur `mainColor` et `secondColor`

### Système de Notifications Toast
- Notifications contextuelles pour toutes les actions
- Auto-suppression après 5 secondes
- Types : success, error, warning, info

### Gestion des Erreurs
- Intercepteurs Axios pour la gestion globale des erreurs
- Gestion automatique de l'expiration des tokens
- Messages d'erreur contextuels

### Recherche et Filtrage
- Recherche en temps réel sur les conférences
- Filtrage par titre et description
- Résultats dynamiques

### Responsive Design
- Interface adaptative pour tous les écrans
- Navigation mobile optimisée
- Grilles responsives

## 🔐 Sécurité et Authentification

### Système de Rôles
- **Utilisateur** : Consultation des conférences
- **Administrateur** : Accès complet à l'administration

### Protection des Routes
- Routes protégées avec `ProtectedRoute`
- Redirection automatique selon les permissions
- Persistance de session avec localStorage

### Gestion des Tokens
- Stockage sécurisé des tokens d'authentification
- Auto-déconnexion en cas de token expiré
- Intercepteurs pour l'ajout automatique des headers

## 📱 Interface Utilisateur

### Design System
- Variables CSS pour la cohérence
- Composants réutilisables et modulaires
- Système de couleurs cohérent

### Accessibility
- Labels appropriés pour les formulaires
- Navigation au clavier supportée
- Contraste suffisant pour la lisibilité
- Attributs ARIA pour les lecteurs d'écran

## 🧪 Scripts Disponibles

```bash
# Démarrage en développement
npm run dev

# Build de production
npm run build

# Prévisualisation du build
npm run preview
```

## 🌟 Points Forts de l'Architecture

### Séparation des Responsabilités
- Services dédiés pour les appels API
- Contexts pour la gestion d'état global
- Hooks personnalisés pour la logique métier

### Modulaité
- Composants réutilisables et testables
- Structure de dossiers claire et organisée
- Types TypeScript pour la sécurité

### Performance
- Lazy loading des images
- Optimisation des re-renders
- Gestion optimiste des mises à jour

### Maintenabilité
- Code commenté aux endroits critiques
- Patterns React modernes
- Gestion d'erreurs robuste

## 🎨 Personnalisation

### Thèmes
Les couleurs peuvent être personnalisées via les variables CSS dans `globals.css` :

```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #64748b;
  /* ... autres variables */
}
```

### Composants
Tous les composants sont modulaires et peuvent être facilement personnalisés ou étendus.

## 📝 Licence

Ce projet est sous licence MIT.
