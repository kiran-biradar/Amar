const axios = require('axios');

async function testResearchAPI() {
  try {
    console.log('Testing research API...');
    
    const response = await axios.post('http://localhost:3001/api/research', {
      topic: 'machine learning'
    }, {
      timeout: 30000 // 30 second timeout
    });
    
    console.log('Research API Response:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Error testing research API:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    }
  }
}

testResearchAPI();