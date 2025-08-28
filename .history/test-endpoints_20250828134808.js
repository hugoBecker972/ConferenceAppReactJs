// Script pour identifier les vrais endpoints de l'API
import https from 'https';
import http from 'http';

async function testAPIEndpoints() {
  console.log('🔍 Découverte des endpoints API...\n');

  const baseURL = 'http://localhost:4555';
  
  // Récupérer un ID de conférence valide
  const confResponse = await fetch(`${baseURL}/conferences`);
  const conferences = await confResponse.json();
  const confId = conferences[0]._id;
  
  console.log(`🎯 ID de test: ${confId}\n`);
  
  // Tester différentes variantes d'endpoints
  const endpoints = [
    // Pour les conférences
    { method: 'GET', url: `/conference/${confId}`, desc: 'Récupérer une conférence par ID dans URL' },
    { method: 'GET', url: `/conference?id=${confId}`, desc: 'Récupérer une conférence par ID en query' },
    { method: 'GET', url: `/conferences/${confId}`, desc: 'Récupérer une conférence (pluriel)' },
    
    // Pour la suppression
    { method: 'DELETE', url: `/conference/${confId}`, desc: 'Supprimer une conférence par ID dans URL' },
    { method: 'DELETE', url: `/conference?id=${confId}`, desc: 'Supprimer une conférence par ID en query' },
    { method: 'DELETE', url: `/conferences/${confId}`, desc: 'Supprimer une conférence (pluriel)' },
    { method: 'POST', url: `/conference/delete`, desc: 'Supprimer par POST', body: { id: confId } },
    
    // Pour les utilisateurs
    { method: 'GET', url: `/users`, desc: 'Récupérer tous les utilisateurs' },
    { method: 'GET', url: `/user`, desc: 'Endpoint utilisateur (singulier)' },
    { method: 'POST', url: `/users`, desc: 'POST sur users' },
  ];
  
  for (const endpoint of endpoints) {
    console.log(`🧪 ${endpoint.method} ${endpoint.url} - ${endpoint.desc}`);
    
    try {
      const options = {
        method: endpoint.method,
        headers: {
          'Content-Type': 'application/json',
        },
      };
      
      if (endpoint.body) {
        options.body = JSON.stringify(endpoint.body);
      }
      
      const response = await fetch(`${baseURL}${endpoint.url}`, options);
      const text = await response.text();
      
      console.log(`   ✅ Statut: ${response.status}`);
      
      if (response.status !== 404) {
        try {
          const json = JSON.parse(text);
          console.log(`   📊 JSON valide: ${JSON.stringify(json).substring(0, 100)}...`);
        } catch {
          console.log(`   📊 Texte: ${text.substring(0, 100)}...`);
        }
      }
      
    } catch (error) {
      console.log(`   ❌ Erreur: ${error.message}`);
    }
    
    console.log('');
  }
}

testAPIEndpoints();
