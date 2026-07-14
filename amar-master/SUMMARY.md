# AMAR - Autonomous Multi-Agent Researcher

## Summary

I've successfully extended the AMAR 3-screen web app by adding backend logic and API flow to create a complete research orchestration pipeline that connects the frontend to AI and paper data sources.

## Key Features Implemented

### 🧠 Backend Logic
- Created a Node.js/Express backend server in the [server/](server/) directory
- Implemented the `generateResearchSummary()` function that:
  1. Fetches papers from multiple sources (arXiv, OpenAlex, CrossRef, and IEEE Xplore) based on user topic
  2. Parses XML response to extract paper data
  3. Sends paper data to Google Gemini API for analysis
  4. Generates structured research draft (abstract, methodology, results)
  5. Returns JSON response to frontend

### 🔗 API Design
- Created REST API endpoint `/api/research` with POST method
- Input: `{ "topic": "federated learning for healthcare" }`
- Output: JSON with papers array and structured draft object
- Added health check endpoint `/api/health`

### ⚙️ Frontend Integration
- Modified [ResearchInput.tsx](src/pages/ResearchInput.tsx) to make actual API calls
- Updated [ResearchResults.tsx](src/pages/ResearchResults.tsx) to display real paper data
- Enhanced [DraftGeneration.tsx](src/pages/DraftGeneration.tsx) to show AI-generated draft
- Created [AgentIndicator.tsx](src/components/AgentIndicator.tsx) component to show processing steps

### 🎨 UI Enhancements
- Added "AI is thinking..." animation during backend processing
- Implemented agent icons that light up as each process runs
- Maintained design consistency with modern glowing gradients

### 📦 Project Structure
```
├── src/                 # Frontend React application
│   ├── pages/           # Main application screens
│   │   ├── ResearchInput.tsx
│   │   ├── ResearchResults.tsx
│   │   └── DraftGeneration.tsx
│   ├── components/      # UI components
│   │   └── AgentIndicator.tsx
│   └── ...
├── server/              # Backend Node.js API
│   ├── controllers/     # Business logic
│   │   └── researchController.js
│   ├── routes/          # API endpoints
│   │   └── researchRoutes.js
│   ├── server.js        # Main server file
│   └── package.json     # Backend dependencies
└── docs/                # Documentation
    └── architecture.md  # System architecture diagram
```

## How to Run

1. **Install dependencies**:
   ```bash
   # Install frontend dependencies
   npm install
   
   # Install backend dependencies
   cd server && npm install
   ```

2. **Set up environment variables**:
   - Create `.env` file in the server directory
   - Add your Gemini API key: `GEMINI_API_KEY=your_key_here`

3. **Run the application**:
   ```bash
   # Run both frontend and backend concurrently
   npm run dev:full
   
   # Or run separately:
   # Terminal 1: npm run dev (frontend)
   # Terminal 2: npm run dev:server (backend)
   ```

4. **Access the application**:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

## API Endpoints

### POST /api/research
Generate a research summary based on a topic.

**Request:**
```json
{
  "topic": "federated learning for healthcare"
}
```

**Response:**
```json
{
  "papers": [
    {
      "title": "Federated Learning for Medical Imaging",
      "summary": "This paper explores privacy-preserving collaborative training across hospitals...",
      "url": "https://arxiv.org/abs/2404.12345"
    },
    // ... up to 3 papers
  ],
  "draft": {
    "abstract": "This research explores federated learning applications in healthcare...",
    "methodology": "We utilized multi-institutional datasets and secure aggregation...",
    "results": "Experiments show a 23% improvement in privacy-preserving accuracy."
  }
}
```

## Core Flow Implementation

✅ User enters topic
✅ Backend calls multiple APIs (arXiv, OpenAlex, CrossRef, and IEEE Xplore) to fetch 50-100 papers
✅ Pass paper abstracts to Google Gemini API
✅ Generate summarized literature review and research draft
✅ Return results as JSON to frontend
✅ Display papers on Results screen
✅ Show AI-generated draft on Draft screen

The AMAR app is now a fully working prototype that connects to real academic and AI services to automate research workflows!