// Script de test pour vérifier les données dans MongoDB
import { MongoClient } from 'mongodb';

const MONGODB_URI = 'mongodb://localhost:27017';

async function testDatabase() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    console.log('✅ Connecté à MongoDB');
    
    // Lister toutes les bases de données
    const adminDb = client.db().admin();
    const dbs = await adminDb.listDatabases();
    console.log('\n📋 Bases de données disponibles:');
    dbs.databases.forEach(db => {
      console.log(`  - ${db.name} (${db.sizeOnDisk} bytes)`);
    });
    
    // Tester différentes bases de données possibles
    const possibleDbNames = ['conference_db', 'test', 'admin', 'local', 'mns', 'conferences'];
    
    for (const dbName of possibleDbNames) {
      const db = client.db(dbName);
      try {
        const collections = await db.listCollections().toArray();
        if (collections.length > 0) {
          console.log(`\n🔍 Base "${dbName}" contient:`);
          for (const collection of collections) {
            const count = await db.collection(collection.name).countDocuments();
            console.log(`  - Collection "${collection.name}": ${count} documents`);
            
            if (collection.name === 'users' && count > 0) {
              const users = await db.collection('users').find({}).toArray();
              console.log('    👤 Utilisateurs:', users.map(u => u.id || u.username || u._id));
            }
            
            if (collection.name === 'conferences' && count > 0) {
              const conferences = await db.collection('conferences').find({}).limit(3).toArray();
              console.log('    🎯 Conférences:', conferences.map(c => c.title));
            }
          }
        }
      } catch (error) {
        // Base vide ou inaccessible
      }
    }
    
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await client.close();
  }
}

testDatabase();
