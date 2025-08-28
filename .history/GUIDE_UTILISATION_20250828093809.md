# Guide d'Utilisation - Application de Gestion de Conférences

## 🎯 Vue d'ensemble

Cette application React permet de consulter et gérer des conférences avec deux niveaux d'accès :
- **Utilisateurs publics** : Consultation des conférences
- **Administrateurs** : Gestion complète des conférences et utilisateurs

## 🏠 Page d'Accueil

### Fonctionnalités
- Affichage de toutes les conférences sous forme de grille responsive
- Barre de recherche en temps réel (titre, sujet, lieu)
- Cartes de conférences avec informations essentielles
- Navigation vers les détails de chaque conférence

### Utilisation
1. Visitez `http://localhost:3001`
2. Explorez les conférences affichées
3. Utilisez la barre de recherche pour filtrer
4. Cliquez sur "Voir les détails" pour plus d'informations

## 🔍 Page de Détail de Conférence

### Fonctionnalités
- Informations complètes de la conférence
- Thème de couleur dynamique basé sur le sujet
- Design responsive avec mise en page adaptée
- Bouton de retour vers l'accueil

### Navigation
- URL : `/conference/:id`
- Accessible depuis les cartes de l'accueil
- Gestion des conférences inexistantes (404)

## 🔐 Authentification

### Connexion
- URL : `/login`
- Formulaire avec validation en temps réel
- Messages d'erreur contextuels
- Redirection automatique après connexion

### Comptes de test
```
Administrateur :
Email : admin@conference.fr
Mot de passe : admin123

Utilisateur standard :
Email : user@conference.fr
Mot de passe : user123
```

## ⚙️ Interface d'Administration

### Accès
- Réservé aux utilisateurs avec rôle "admin"
- Navigation automatique vers `/admin/conferences` après connexion admin
- Menu de navigation entre conférences et utilisateurs

### Gestion des Conférences (`/admin/conferences`)

#### Fonctionnalités
- Vue d'ensemble de toutes les conférences
- Actions CRUD complètes
- Formulaires modaux pour création/modification
- Suppression avec confirmation

#### Utilisation
1. **Ajouter une conférence**
   - Cliquez sur "Ajouter une conférence"
   - Remplissez le formulaire modal
   - Validation automatique des champs
   - Sauvegarde et mise à jour de la liste

2. **Modifier une conférence**
   - Cliquez sur "Modifier" sur une conférence
   - Le formulaire se pré-remplit avec les données existantes
   - Modifiez les champs souhaités
   - Sauvegardez les modifications

3. **Supprimer une conférence**
   - Cliquez sur "Supprimer"
   - Confirmez l'action dans la boîte de dialogue
   - Suppression immédiate de la liste

### Gestion des Utilisateurs (`/admin/users`)

#### Fonctionnalités
- Liste de tous les utilisateurs
- Promotion/rétrogradation des rôles
- Ajout de nouveaux utilisateurs
- Suppression d'utilisateurs

#### Utilisation
1. **Changer un rôle**
   - Cliquez sur "Promouvoir admin" ou "Rétrograder utilisateur"
   - Le changement est immédiat

2. **Ajouter un utilisateur**
   - Cliquez sur "Ajouter un utilisateur"
   - Remplissez le formulaire
   - Le rôle par défaut est "user"

3. **Supprimer un utilisateur**
   - Cliquez sur "Supprimer"
   - Confirmation requise
   - Suppression immédiate

## 🎨 Interface Utilisateur

### Design System
- Palette de couleurs cohérente
- Thèmes dynamiques pour les conférences
- Interface responsive (mobile, tablet, desktop)
- Composants réutilisables

### Navigation
- **Menu principal** : Accueil, Connexion/Déconnexion
- **Menu admin** : Conférences, Utilisateurs
- **Breadcrumbs** : Navigation contextuelle
- **Boutons retour** : Navigation intuitive

### Notifications
- Messages de succès en vert
- Messages d'erreur en rouge
- Notifications toast avec auto-fermeture
- Feedback visuel pour toutes les actions

## 🔧 Fonctionnalités Techniques

### Recherche
- Recherche en temps réel sans rechargement
- Filtrage par titre, sujet et lieu
- Résultats instantanés
- Conservation des filtres lors de la navigation

### Gestion d'État
- Context API pour l'authentification
- État local pour les formulaires
- Cache intelligent des données
- Synchronisation automatique

### Validation
- Validation des formulaires en temps réel
- Messages d'erreur contextuels
- Prévention des soumissions invalides
- Gestion des cas limites

### Responsive Design
- **Mobile** (< 768px) : Navigation simplifiée, cartes empilées
- **Tablet** (768px - 1024px) : Grille adaptée, menus compacts
- **Desktop** (> 1024px) : Interface complète, grille optimisée

## 🚨 Gestion des Erreurs

### Pages d'Erreur
- **404** : Page non trouvée avec navigation vers l'accueil
- **403** : Accès refusé pour les zones admin
- **500** : Erreurs serveur avec retry automatique

### Fallbacks
- Données de démonstration si l'API est indisponible
- Messages d'erreur clairs et actionnables
- Récupération gracieuse des erreurs

## 📱 Utilisation Mobile

### Optimisations
- Interface tactile optimisée
- Menus collapsibles
- Cartes adaptées aux petits écrans
- Navigation par swipe

### Performance
- Lazy loading des images
- Minification automatique
- Cache navigateur optimisé
- Bundle splitting

## 🔄 Workflow Typique

### Utilisateur Public
1. Visite de la page d'accueil
2. Navigation des conférences disponibles
3. Utilisation de la recherche si nécessaire
4. Consultation des détails des conférences d'intérêt

### Administrateur
1. Connexion avec les identifiants admin
2. Redirection automatique vers l'interface d'administration
3. Gestion des conférences (ajout, modification, suppression)
4. Gestion des utilisateurs et de leurs rôles
5. Déconnexion sécurisée

## ⚡ Bonnes Pratiques

### Performance
- Évitez de rafraîchir la page inutilement
- Utilisez la recherche pour filtrer les grandes listes
- Fermez les modales après utilisation

### Sécurité
- Déconnectez-vous après chaque session admin
- Ne partagez pas les identifiants administrateur
- Vérifiez les URL avant de cliquer

### Expérience Utilisateur
- Utilisez les notifications pour comprendre les actions
- Naviguez avec les boutons retour plutôt que le navigateur
- Sauvegardez régulièrement vos modifications

---

Pour toute question technique, consultez le fichier README.md ou le code source de l'application.
