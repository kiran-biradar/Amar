# AMAR Phase 4 - Autonomous Research Lab

AMAR (Autonomous Multi-Agent Researcher) Phase 4 is a fully autonomous research assistant that can research, critique, simulate, and verify results autonomously in a stunning interactive UI.

## 🚀 Key Features

### 🧩 Multi-Agent Orchestration
- Coordinated pipeline of specialized AI agents
- Real-time agent status monitoring
- Sequential task execution with error handling

### 🧪 Docker-Based Experiment Sandbox
- Secure code execution in isolated containers
- Reproducible experiments with consistent environments
- Resource monitoring and logging

### 🔗 Citation & Reproducibility Verification
- Automated citation validation against academic databases
- Results verification and accuracy checking
- Comprehensive verification reports

### 🧠 Memory Persistence Between Sessions
- Session history storage and retrieval
- Persistent research context and findings
- Cross-session knowledge retention

### 🖥️ Real-Time Agent Console
- Live task updates and progress monitoring
- Detailed execution logs per agent
- Interactive debugging interface

## 🏗️ Architecture Overview

```
User Query
    ↓
[ Orchestrator ]
    ├── Searcher Agent (find papers)
    ├── Summarizer Agent (summarize methods)
    ├── Critic Agent (identify research gaps)
    ├── Developer Agent (generate experiment code)
    ├── Experimenter Agent (execute in sandbox)
    ├── Writer Agent (generate paper draft)
    └── Verifier Agent (validate citations + results)
    ↓
[ Final Output: Verified Draft + Logs + Code Notebook ]
```

## 🧠 Agent Pipeline

1. **Searcher Agent**: Finds relevant papers using arXiv API, OpenAlex API, CrossRef API, and IEEE Xplore API
2. **Summarizer Agent**: Extracts key methods and findings
3. **Critic Agent**: Identifies research gaps and opportunities
4. **Developer Agent**: Generates experiment code in Python
5. **Experimenter Agent**: Executes code in Docker sandbox
6. **Verifier Agent**: Validates citations and results
7. **Writer Agent**: Produces final research draft

## 🐳 Docker Sandbox

The Experimenter Agent uses Docker to run experiments securely:

- Isolated Python environments
- Consistent dependency management
- Resource usage monitoring
- Execution logging and error handling

## 📊 Output Features

- Verified research reports with inline citations
- Generated code notebooks
- Experiment results and metrics
- Verification summary with confidence scores
- Export to PDF and Markdown formats

## 🎨 UI/UX Features

- Modern dark mode interface with glowing gradients
- Real-time agent status visualization
- Interactive research dashboard
- Session memory with history browser
- Live console for monitoring execution

## 🛠️ Tech Stack

### Frontend
- React 18 with TypeScript
- Vite build system
- Tailwind CSS for styling
- Framer Motion for animations
- shadcn/ui components

### Backend
- Node.js with Express
- Google Gemini API for AI processing
- Docker SDK for sandboxing
- Firebase/SUPABASE for persistence

### Infrastructure
- Docker for experiment isolation
- WebSocket for real-time updates
- REST API for agent communication

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- Docker Desktop
- Google Gemini API key
- Firebase/SUPABASE account (optional)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd amar-research-lab
   ```

2. **Install dependencies:**
   ```bash
   npm install
   cd server && npm install
   ```

3. **Configure environment:**
   ```bash
   # In server/.env
   GEMINI_API_KEY=your_gemini_api_key
   FIREBASE_CONFIG=your_firebase_config  # Optional
   ```

4. **Start the application:**
   ```bash
   # Terminal 1: Start backend
   cd server && npm run dev
   
   # Terminal 2: Start frontend
   npm run dev
   ```

5. **Access the application:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

## 🔧 API Endpoints

### Core Pipeline
- `POST /api/orchestrator/start` - Start research pipeline
- `GET /api/orchestrator/status/:sessionId` - Get pipeline status

### Individual Agents
- `POST /api/research` - Search and summarize papers
- `POST /api/critic` - Analyze research gaps
- `POST /api/save` - Save research session
- `GET /api/projects` - Get saved projects

## 📁 Project Structure

```
├── src/
│   ├── pages/           # Main application screens
│   ├── components/      # Reusable UI components
│   ├── hooks/           # Custom React hooks
│   └── lib/             # Utility functions
├── server/
│   ├── orchestrator/    # Multi-agent coordination
│   ├── controllers/     # Business logic
│   ├── routes/          # API endpoints
│   ├── utils/           # Helper functions
│   └── .env             # Environment variables
└── docs/                # Documentation
```

## 🌐 Deployment

### Recommended Setup
- **Backend**: Render, Railway, or SUPABASE Edge
- **Frontend**: Vercel or Netlify
- **Database**: Firebase Firestore or SUPABASE
- **Real-time**: WebSocket or SUPABASE Realtime

### Environment Variables
```env
GEMINI_API_KEY=your_google_gemini_api_key
FIREBASE_CONFIG=your_firebase_config_json
DOCKER_HOST=your_docker_host  # If using remote Docker
PORT=3001
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## 📄 License

MIT License

## 🙏 Acknowledgments

- Google Gemini for AI capabilities
- Docker for containerization
- React and Vite for frontend performance
- Tailwind CSS for styling