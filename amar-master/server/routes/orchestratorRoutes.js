// server/routes/orchestratorRoutes.js
const express = require('express');
const router = express.Router();
const Orchestrator = require('../orchestrator/Orchestrator');

// Store active orchestrators by session ID
const orchestrators = new Map();

/**
 * POST /api/orchestrator/start
 * Start a new research pipeline
 */
router.post('/orchestrator/start', async (req, res) => {
  try {
    const { topic, sessionId } = req.body;
    
    if (!topic) {
      return res.status(400).json({ error: 'Topic is required' });
    }
    
    // Create a new orchestrator for this session
    const orchestrator = new Orchestrator();
    orchestrators.set(sessionId, orchestrator);
    
    // Start the pipeline
    const result = await orchestrator.runPipeline(topic);
    
    // Clean up the orchestrator
    orchestrators.delete(sessionId);
    
    res.json(result);
  } catch (error) {
    console.error('Orchestrator start error:', error);
    res.status(500).json({ error: 'Failed to start research pipeline' });
  }
});

/**
 * GET /api/orchestrator/status/:sessionId
 * Get the status of an active orchestrator
 */
router.get('/orchestrator/status/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const orchestrator = orchestrators.get(sessionId);
    
    if (!orchestrator) {
      return res.status(404).json({ error: 'Session not found' });
    }
    
    res.json({ agents: orchestrator.agents });
  } catch (error) {
    console.error('Orchestrator status error:', error);
    res.status(500).json({ error: 'Failed to get orchestrator status' });
  }
});

/**
 * POST /api/orchestrator/logs
 * Register for real-time log updates (WebSocket endpoint in real implementation)
 */
router.post('/orchestrator/logs', (req, res) => {
  // In a real implementation, this would register for WebSocket updates
  // For now, we'll just acknowledge the request
  res.json({ message: 'Log streaming endpoint registered' });
});

module.exports = router;