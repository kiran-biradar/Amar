require('dotenv').config();
const express = require('express');
const cors = require('cors');
const researchRoutes = require('./routes/researchRoutes');
const criticRoutes = require('./routes/criticRoutes');
const saveRoutes = require('./routes/saveRoutes');
const orchestratorRoutes = require('./routes/orchestratorRoutes');
const experimentRoutes = require('./routes/experimentRoutes');
const reviewerRoutes = require('./routes/reviewerRoutes');
const coauthorRoutes = require('./routes/coauthorRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', researchRoutes);
app.use('/api', criticRoutes);
app.use('/api', saveRoutes);
app.use('/api', orchestratorRoutes);
app.use('/api', experimentRoutes);
app.use('/api', reviewerRoutes);
app.use('/api', coauthorRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'AMAR backend is running' });
});

// API Documentation
app.get('/', (req, res) => {
  res.json({
    message: 'AMAR - Autonomous Multi-Agent Researcher API',
    endpoints: {
      'POST /api/research': 'Generate research summary based on topic',
      'POST /api/critic': 'Analyze papers and identify research gaps',
      'POST /api/save': 'Save a research project',
      'GET /api/projects': 'Get all saved projects',
      'POST /api/orchestrator/start': 'Start a new research pipeline',
      'GET /api/orchestrator/status/:sessionId': 'Get orchestrator status',
      'POST /api/experiment/generate': 'Generate experiment code for a paper',
      'POST /api/experiment/run': 'Run an experiment with provided code',
      'POST /api/experiment/paper': 'Generate and run experiment for a paper',
      'POST /api/reviewer': 'AI Review Mode - Evaluate research papers automatically',
      'GET /api/reviewer/history': 'Get review history',
      'POST /api/coauthor': 'AI Co-Author Mode - Generate structured research drafts',
      'GET /api/coauthor/history': 'Get draft generation history',
      'POST /api/coauthor/export': 'Export research drafts in various formats',
      'GET /api/health': 'Health check endpoint'
    },
    example: {
      request: {
        method: 'POST',
        url: '/api/research',
        body: {
          topic: 'federated learning for healthcare'
        }
      }
    }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`AMAR backend server running on port ${PORT}`);
  console.log(`API documentation available at http://localhost:${PORT}`);
});