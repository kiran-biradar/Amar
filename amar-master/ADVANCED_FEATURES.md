# AMAR v2.0 - Advanced Multi-Agent Researcher

## New Features Added

### 🧠 1. Critic Agent (Research Gap Finder)
- **Backend**: New `/api/critic` endpoint that analyzes papers and identifies research gaps
- **Frontend**: [ResearchGaps.tsx](file://c:\Users\Hii\Downloads\amar-ai-researcher-main\src\components\ResearchGaps.tsx) component displays animated glowing cards
- **Integration**: Automatically analyzes gaps after fetching papers in [ResearchResults.tsx](file://c:\Users\Hii\Downloads\amar-ai-researcher-main\src\pages\ResearchResults.tsx)

### 📊 2. Knowledge Graph View
- **Frontend**: New [KnowledgeGraph.tsx](file://c:\Users\Hii\Downloads\amar-ai-researcher-main\src\pages\KnowledgeGraph.tsx) page with D3.js visualization
- **Features**: 
  - Force-directed graph of paper relationships
  - Draggable nodes with glowing turquoise highlights
  - Auto-layout button
  - Paper details display
- **Navigation**: Accessible via "View Knowledge Graph" button

### 📥 3. Export System (PDF / Markdown)
- **Frontend**: [ExportButtons.tsx](file://c:\Users\Hii\Downloads\amar-ai-researcher-main\src\components\ExportButtons.tsx) component with floating action buttons
- **Features**:
  - PDF export with jsPDF including topic, gaps, papers, and draft
  - Markdown export for Notion/Obsidian integration
  - Glowing hover effects
- **Integration**: Available on the draft generation page

### ⚡ 4. Save System
- **Backend**: New `/api/save` and `/api/projects` endpoints
- **Frontend**: [SavedProjects.tsx](file://c:\Users\Hii\Downloads\amar-ai-researcher-main\src\components\SavedProjects.tsx) component
- **Features**:
  - Save research projects with all data
  - Load previous research from history
  - Timestamped project list
- **Integration**: Toggleable on the main input page

### 🎨 5. Live Agent Animation
- **Frontend**: Enhanced [AgentIndicator.tsx](file://c:\Users\Hii\Downloads\amar-ai-researcher-main\src\components\AgentIndicator.tsx) with Framer Motion
- **Features**:
  - Sequential glowing animation: Searcher → Summarizer → Critic → Writer
  - Real-time visualization of processing steps
  - Smooth transitions and pulse effects
- **Integration**: Visible on all main pages during processing

## Technical Implementation

### New Files Created
```
/server/controllers/criticController.js     # Critic agent logic
/server/controllers/saveController.js       # Save system logic
/server/routes/criticRoutes.js             # Critic API endpoints
/server/routes/saveRoutes.js               # Save API endpoints
/src/components/AgentIndicator.tsx          # Enhanced agent animation
/src/components/ExportButtons.tsx           # PDF/Markdown export
/src/components/ResearchGaps.tsx            # Gap visualization
/src/components/SavedProjects.tsx           # Save/load UI
/src/pages/KnowledgeGraph.tsx               # Graph visualization
/src/lib/firebase.ts                        # Firebase config
```

### Dependencies Added
- `d3` and `react-d3-graph` for graph visualization
- `jspdf` and `@types/jspdf` for PDF export
- `framer-motion` for animations
- `firebase` for save system

### UI/UX Improvements
- Modern glassmorphism design with turquoise (#48D1CC) and royal blue (#002D72)
- Smooth fade-in animations for all content
- Responsive layout for mobile and desktop
- Glowing effects and hover animations
- Professional footer with attribution

## API Endpoints
- `POST /api/research` - Generate research summary (existing)
- `POST /api/critic` - Analyze papers and identify research gaps (new)
- `POST /api/save` - Save a research project (new)
- `GET /api/projects` - Get all saved projects (new)

## How to Use

1. Enter a research topic on the main page
2. View fetched papers and identified research gaps
3. Generate a structured research draft
4. Export to PDF or Markdown
5. View knowledge graph of paper relationships
6. Save projects for later access

The application maintains the original 3-screen workflow while adding powerful new capabilities for research analysis and collaboration.