const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testModels() {
  try {
    console.log('Testing available models with new API key...');
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    // Test different model names that might be available
    const modelsToTest = [
      "gemini-pro",
      "gemini-1.0-pro",
      "gemini-1.5-pro",
      "gemini-1.5-flash",
      "models/gemini-pro",
      "models/gemini-1.0-pro",
      "models/gemini-1.5-pro",
      "models/gemini-1.5-flash"
    ];
    
    console.log('Testing models:');
    for (const modelName of modelsToTest) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        // Try to make a simple request to verify the model works
        const result = await model.generateContent("Say hello in one word");
        const response = await result.response;
        const text = response.text();
        console.log(`✓ ${modelName} - Success: ${text.trim()}`);
      } catch (error) {
        console.log(`✗ ${modelName} - Failed: ${error.message.substring(0, 50)}...`);
      }
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

testModels();