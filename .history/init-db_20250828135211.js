// Script pour initialiser la base de données avec des données de test
import { MongoClient } from 'mongodb';

const MONGODB_URI = 'mongodb://localhost:27017';
const DB_NAME = 'cyberconf';

async function initializeDatabase() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    console.log('✅ Connecté à MongoDB');
    
    const db = client.db(DB_NAME);
    
    // Supprimer les collections existantes pour repartir à neuf
    try {
      await db.collection('users').drop();
      await db.collection('conferences').drop();
      console.log('🗑️  Collections supprimées');
    } catch (error) {
      console.log('ℹ️  Collections n\'existent pas encore');
    }
    
    // Créer un utilisateur admin
    const userResult = await db.collection('users').insertOne({
      id: 'admin',
      password: 'admin',
      type: 'admin', // Ajout du type admin
      role: 'admin',
      createdAt: new Date()
    });
    console.log('👤 Utilisateur admin créé:', userResult.insertedId);
    
    // Créer quelques conférences de test
    const conferences = [
      {
        title: 'Conférence React 2025',
        date: new Date('2025-09-15T10:00:00Z'),
        description: 'Découvrez les dernières nouveautés de React',
        img: 'https://via.placeholder.com/400x200/61dafb/ffffff?text=React+2025',
        content: `# Conférence React 2025

Cette conférence passionnante vous permettra de découvrir :

## Au programme :
- Les nouveautés de React 19
- Les Server Components en détail
- Optimisation des performances
- Les meilleures pratiques 2025

## Speakers :
Notre équipe d'experts vous accompagnera tout au long de cette journée exceptionnelle.`,
        duration: '2h',
        speakers: [{ firstname: 'John', lastname: 'Doe', bio: 'Expert React' }],
        stakeholders: [{ firstname: 'Jane', lastname: 'Smith', job: 'Organisatrice' }],
        design: { mainColor: '#61dafb', secondColor: '#20232a' },
        osMap: {
          addressl1: '123 Rue de la Tech',
          addressl2: 'Bâtiment Innovation',
          postalCode: '75001',
          city: 'Paris',
          coordinates: [2.3522, 48.8566]
        },
        createdAt: new Date()
      },
      {
        title: 'TypeScript Avancé',
        date: new Date('2025-10-01T14:00:00Z'),
        description: 'Maîtrisez TypeScript comme un expert',
        img: 'https://via.placeholder.com/400x200/3178c6/ffffff?text=TypeScript',
        content: `# TypeScript Avancé

## Techniques avancées et bonnes pratiques TypeScript

### Au programme :
- Types avancés et génériques
- Décorateurs et métadonnées
- Performance et optimisation
- Intégration avec les frameworks modernes`,
        duration: '3h',
        speakers: [{ firstname: 'Alice', lastname: 'Johnson', bio: 'TypeScript Developer' }],
        stakeholders: [{ firstname: 'Bob', lastname: 'Wilson', job: 'Expert TS' }],
        design: { mainColor: '#3178c6', secondColor: '#ffffff' },
        osMap: {
          addressl1: '456 Avenue des Développeurs',
          addressl2: 'Campus Tech',
          postalCode: '69000',
          city: 'Lyon',
          coordinates: [4.8357, 45.7640]
        },
        createdAt: new Date()
      },
      {
        title: 'Vue.js et l\'écosystème moderne',
        date: new Date('2025-11-15T09:00:00Z'),
        description: 'Explorez Vue.js 3 et ses dernières fonctionnalités',
        img: 'https://via.placeholder.com/400x200/4FC08D/ffffff?text=Vue.js',
        content: `# Vue.js et l'écosystème moderne

## Découvrez Vue.js 3 et son écosystème

### Points clés :
- Composition API
- Vite et le tooling moderne
- Pinia pour la gestion d'état
- Nuxt.js pour les applications fullstack`,
        duration: '2h30',
        speakers: [{ firstname: 'Marie', lastname: 'Dupont', bio: 'Vue.js Core Team' }],
        stakeholders: [{ firstname: 'Pierre', lastname: 'Martin', job: 'CTO' }],
        design: { mainColor: '#4FC08D', secondColor: '#35495e' },
        osMap: {
          addressl1: '789 Boulevard du Web',
          addressl2: 'Centre de conférences',
          postalCode: '33000',
          city: 'Bordeaux',
          coordinates: [-0.5792, 44.8378]
        },
        createdAt: new Date()
      }
    ];
    
    const conferenceResult = await db.collection('conferences').insertMany(conferences);
    console.log('🎯 Conférences créées:', conferenceResult.insertedIds);
    
    console.log('\n✅ Base de données initialisée avec succès !');
    console.log('👤 Utilisateur admin: id="admin", password="admin"');
    console.log(`🎯 ${conferences.length} conférences créées`);
    
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await client.close();
  }
}

initializeDatabase();
