// test-backend.cjs
const fs = require('fs');

// Check if server files exist
const serverFiles = [
  'server/server.js',
  'server/controllers/researchController.js',
  'server/routes/researchRoutes.js',
  'server/package.json'
];

let allFilesExist = true;

serverFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✓ ${file} exists`);
  } else {
    console.log(`✗ ${file} missing`);
    allFilesExist = false;
  }
});

// Check if .env file has Gemini API key
try {
  const envContent = fs.readFileSync('server/.env', 'utf8');
  if (envContent.includes('GEMINI_API_KEY')) {
    console.log('✓ Gemini API key configured');
  } else {
    console.log('⚠ Gemini API key not found in .env file');
  }
} catch (err) {
  console.log('✗ server/.env file missing');
}

if (allFilesExist) {
  console.log('\n✅ All backend files are in place!');
  console.log('To test the backend API:');
  console.log('1. cd server');
  console.log('2. Ensure .env file has your GEMINI_API_KEY');
  console.log('3. npm run dev');
  console.log('4. The server will run on http://localhost:3001');
} else {
  console.log('\n❌ Some backend files are missing!');
}