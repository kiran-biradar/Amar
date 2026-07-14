# AMAR - Autonomous Multi-Agent Researcher (Phase 4)

AMAR is a web application that automates research workflows by connecting to academic databases and using AI to generate literature reviews and research drafts. Phase 4 introduces a fully autonomous research lab with multi-agent orchestration, Docker sandboxing, and real-time verification.

## 🚀 Phase 4 Features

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

## 🎨 UI/UX Features

- Modern dark mode interface with glowing gradients
- Real-time agent status visualization
- Interactive research dashboard
- Session memory with history browser
- Live console for monitoring execution
- Floating action buttons and animated transitions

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

## 📁 Project Structure

```
├── src/                 # Frontend React application
│   ├── pages/           # Main application screens
│   ├── components/      # UI components
│   └── ...
├── server/              # Backend Node.js API
│   ├── orchestrator/    # Multi-agent coordination
│   ├── controllers/     # Business logic
│   ├── routes/          # API endpoints
│   └── utils/           # Helper functions
└── docs/                # Documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Docker Desktop
- npm or yarn
- Google Gemini API key

### Frontend Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. The frontend will be available at `http://localhost:5173`

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

5. The backend API will be available at `http://localhost:3001`

## 🧪 Docker Sandbox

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

## 🔧 API Endpoints

### Core Pipeline
- `POST /api/orchestrator/start` - Start research pipeline
- `GET /api/orchestrator/status/:sessionId` - Get pipeline status

### Individual Agents
- `POST /api/research` - Generate research summary based on topic
- `POST /api/critic` - Analyze papers and identify research gaps
- `POST /api/save` - Save a research project
- `GET /api/projects` - Get all saved projects
- `GET /api/health` - Health check endpoint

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
    {
      "title": "Secure Aggregation in Healthcare FL",
      "summary": "A new approach to encryption and gradient sharing in FL systems...",
      "url": "https://arxiv.org/abs/2403.67890"
    }
  ],
  "draft": {
    "abstract": "This research explores federated learning applications in healthcare...",
    "methodology": "We utilized multi-institutional datasets and secure aggregation...",
    "results": "Experiments show a 23% improvement in privacy-preserving accuracy."
  }
}
```

### POST /api/critic

Analyze papers and identify research gaps.

**Request:**
```json
{
  "papers": [
    {
      "title": "Paper 1",
      "summary": "Summary of paper 1"
    },
    {
      "title": "Paper 2", 
      "summary": "Summary of paper 2"
    }
  ]
}
```

**Response:**
```json
{
  "gaps": [
    "No standardized benchmark datasets for comparison.",
    "Limited work on real-time federated learning in healthcare.",
    "Lack of energy-efficient aggregation protocols."
  ]
}
```

## 🌐 Deployment

### Recommended Setup
- **Backend**: Render, Railway, or SUPABASE Edge
- **Frontend**: Vercel or Netlify
- **Database**: Firebase Firestore or SUPABASE
- **Real-time**: WebSocket or SUPABASE Realtime

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## 📄 License

MIT License