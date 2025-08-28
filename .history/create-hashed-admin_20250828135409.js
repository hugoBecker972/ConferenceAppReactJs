// Script pour créer un utilisateur avec mot de passe hashé
import { MongoClient } from 'mongodb';
import crypto from 'crypto';

const MONGODB_URI = 'mongodb://localhost:27017';
const DB_NAME = 'cyberconf';

async function createHashedAdmin() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    const db = client.db(DB_NAME);
    
    // Supprimer l'utilisateur admin existant
    await db.collection('users').deleteOne({ id: 'admin' });
    
    // Essayer différents types de hash
    const passwords = {
      'admin': 'admin', // Plain text
      'admin_md5': crypto.createHash('md5').update('admin').digest('hex'),
      'admin_sha256': crypto.createHash('sha256').update('admin').digest('hex'),
      'admin_sha1': crypto.createHash('sha1').update('admin').digest('hex')
    };
    
    console.log('Mots de passe générés:');
    Object.entries(passwords).forEach(([key, value]) => {
      console.log(`${key}: ${value}`);
    });
    
    // Créer avec le hash MD5 (souvent utilisé dans les anciennes APIs)
    const userResult = await db.collection('users').insertOne({
      id: 'admin',
      password: passwords.admin_md5,
      type: 'admin',
      role: 'admin',
      createdAt: new Date()
    });
    
    console.log('Utilisateur admin créé avec MD5:', userResult.insertedId);
    
    // Créer aussi un utilisateur plain text en backup
    await db.collection('users').insertOne({
      id: 'adminplain',
      password: 'admin',
      type: 'admin',
      role: 'admin',
      createdAt: new Date()
    });
    
    console.log('Utilisateur adminplain créé');
    
  } catch (error) {
    console.error('Erreur:', error);
  } finally {
    await client.close();
  }
}

createHashedAdmin();
