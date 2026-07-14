// test-frontend.cjs
const fs = require('fs');

// Check if frontend files exist
const frontendFiles = [
  'src/pages/ResearchInput.tsx',
  'src/pages/ResearchResults.tsx',
  'src/pages/DraftGeneration.tsx',
  'src/components/AgentIndicator.tsx'
];

let allFilesExist = true;

frontendFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✓ ${file} exists`);
  } else {
    console.log(`✗ ${file} missing`);
    allFilesExist = false;
  }
});

if (allFilesExist) {
  console.log('\n✅ All frontend files are in place!');
  console.log('To test the frontend:');
  console.log('1. npm run dev');
  console.log('2. The app will run on http://localhost:5173');
} else {
  console.log('\n❌ Some frontend files are missing!');
}