// Script de test pour vérifier la connectivité avec l'API
const https = require('https');
const http = require('http');

async function testAPI() {
  console.log('🧪 Test de connectivité avec l\'API...\n');

  // Test 1: Vérifier que l'API répond
  try {
    const response = await fetch('http://localhost:4555/conferences');
    console.log('✅ API accessible:', response.status);
    
    const data = await response.text();
    console.log('📊 Réponse reçue:', data.substring(0, 200) + '...');
    
    // Essayer de parser en JSON
    try {
      const jsonData = JSON.parse(data);
      console.log('✅ Format JSON valide');
      console.log('📋 Structure:', Object.keys(jsonData));
    } catch (e) {
      console.log('⚠️ Réponse non-JSON');
    }
    
  } catch (error) {
    console.log('❌ Erreur de connexion à l\'API:', error.message);
  }

  // Test 2: Test de login
  try {
    console.log('\n🔐 Test de connexion...');
    const loginResponse = await fetch('http://localhost:4555/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: 'admin',
        password: 'admin'
      })
    });
    
    console.log('🔐 Statut login:', loginResponse.status);
    const loginData = await loginResponse.text();
    console.log('🔐 Réponse login:', loginData.substring(0, 200));
    
  } catch (error) {
    console.log('❌ Erreur de login:', error.message);
  }
}

testAPI().catch(console.error);
