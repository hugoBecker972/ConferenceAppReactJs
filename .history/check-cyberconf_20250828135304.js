// Script pour vérifier spécifiquement cyberconf
import { MongoClient } from 'mongodb';

const MONGODB_URI = 'mongodb://localhost:27017';

async function checkCyberconf() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    const db = client.db('cyberconf');
    
    const collections = await db.listCollections().toArray();
    console.log('Collections dans cyberconf:', collections.map(c => c.name));
    
    if (collections.find(c => c.name === 'users')) {
      const users = await db.collection('users').find({}).toArray();
      console.log('Utilisateurs:', users);
    }
    
    if (collections.find(c => c.name === 'conferences')) {
      const count = await db.collection('conferences').countDocuments();
      console.log('Nombre de conférences:', count);
    }
    
  } catch (error) {
    console.error('Erreur:', error);
  } finally {
    await client.close();
  }
}

checkCyberconf();
