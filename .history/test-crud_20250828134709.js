// Script pour tester les endpoints CRUD
import https from 'https';
import http from 'http';

async function testCRUD() {
  console.log('🧪 Test des opérations CRUD...\n');

  const baseURL = 'http://localhost:4555';
  
  // Test 1: Récupérer toutes les conférences
  console.log('📋 Test: GET /conferences');
  try {
    const response = await fetch(`${baseURL}/conferences`);
    const data = await response.json();
    console.log(`✅ Statut: ${response.status}`);
    console.log(`📊 Nombre de conférences: ${Array.isArray(data) ? data.length : 'Format inattendu'}`);
    
    if (Array.isArray(data) && data.length > 0) {
      const firstConf = data[0];
      const confId = firstConf._id || firstConf.id;
      console.log(`🎯 Première conférence ID: ${confId}`);
      
      // Test 2: Récupérer une conférence spécifique
      console.log(`\n📋 Test: GET /conference/${confId}`);
      try {
        const confResponse = await fetch(`${baseURL}/conference/${confId}`);
        const confData = await confResponse.json();
        console.log(`✅ Statut: ${confResponse.status}`);
        console.log(`📊 Structure complète:`, JSON.stringify(confData, null, 2));
        console.log(`📊 Titre: ${confData.conference?.title || confData.title || 'Erreur'}`);
      } catch (error) {
        console.log(`❌ Erreur: ${error.message}`);
      }
      
      // Test 3: Tenter de supprimer une conférence
      console.log(`\n🗑️ Test: DELETE /conference?id=${confId}`);
      try {
        const deleteResponse = await fetch(`${baseURL}/conference?id=${confId}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        const deleteData = await deleteResponse.text();
        console.log(`✅ Statut: ${deleteResponse.status}`);
        console.log(`📊 Réponse: ${deleteData.substring(0, 200)}`);
      } catch (error) {
        console.log(`❌ Erreur: ${error.message}`);
      }
    }
  } catch (error) {
    console.log(`❌ Erreur: ${error.message}`);
  }

  // Test 4: Récupérer les utilisateurs
  console.log('\n👤 Test: GET /users');
  try {
    const usersResponse = await fetch(`${baseURL}/users`);
    const usersData = await usersResponse.json();
    console.log(`✅ Statut: ${usersResponse.status}`);
    console.log(`📊 Nombre d'utilisateurs: ${Array.isArray(usersData.User || usersData) ? (usersData.User || usersData).length : 'Format inattendu'}`);
    
    if (usersData.User && usersData.User.length > 0) {
      const firstUser = usersData.User[0];
      const userId = firstUser._id || firstUser.id;
      console.log(`👤 Premier utilisateur ID: ${userId}, Type: ${firstUser.type}`);
      
      // Test 5: Changer le type d'utilisateur
      console.log(`\n🔄 Test: PATCH /usertype?id=${userId}`);
      try {
        const typeResponse = await fetch(`${baseURL}/usertype?id=${userId}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            newType: 'admin'
          })
        });
        const typeData = await typeResponse.json();
        console.log(`✅ Statut: ${typeResponse.status}`);
        console.log(`📊 Réponse: ${JSON.stringify(typeData)}`);
      } catch (error) {
        console.log(`❌ Erreur: ${error.message}`);
      }
    }
  } catch (error) {
    console.log(`❌ Erreur: ${error.message}`);
  }
}

testCRUD();
