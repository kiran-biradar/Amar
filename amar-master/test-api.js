// test-api.js
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function testAPI() {
  try {
    const response = await fetch('http://localhost:3001/api/health');
    const data = await response.json();
    console.log('Health check response:', data);
    
    // Test the research endpoint
    const researchResponse = await fetch('http://localhost:3001/api/research', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        topic: 'machine learning'
      })
    });
    
    const researchData = await researchResponse.json();
    console.log('Research response:', researchData);
  } catch (error) {
    console.error('Error testing API:', error.message);
  }
}

testAPI();