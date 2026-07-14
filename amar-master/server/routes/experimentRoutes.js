// server/routes/experimentRoutes.js
const express = require('express');
const router = express.Router();
const { generateExperimentCodeForPaper } = require('../orchestrator/DeveloperAgent');
const { runExperiment } = require('../orchestrator/ExperimenterAgent');

/**
 * POST /api/experiment/generate
 * Generate experiment code for a specific paper
 */
router.post('/experiment/generate', async (req, res) => {
  try {
    const { title, abstract, keywords } = req.body;
    
    if (!title || !abstract) {
      return res.status(400).json({ error: 'Title and abstract are required' });
    }
    
    const code = await generateExperimentCodeForPaper({ title, abstract, keywords });
    
    res.json({ code });
  } catch (error) {
    console.error('Experiment generation error:', error);
    res.status(500).json({ error: 'Failed to generate experiment code' });
  }
});

/**
 * POST /api/experiment/run
 * Run an experiment with provided code
 */
router.post('/experiment/run', async (req, res) => {
  try {
    const { code } = req.body;
    
    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }
    
    const results = await runExperiment(code);
    
    res.json(results);
  } catch (error) {
    console.error('Experiment execution error:', error);
    res.status(500).json({ error: 'Failed to run experiment' });
  }
});

/**
 * POST /api/experiment/paper
 * Generate and run experiment for a specific paper in one step
 */
router.post('/experiment/paper', async (req, res) => {
  try {
    const { title, abstract, keywords } = req.body;
    
    if (!title || !abstract) {
      return res.status(400).json({ error: 'Title and abstract are required' });
    }
    
    // Generate code
    const code = await generateExperimentCodeForPaper({ title, abstract, keywords });
    
    // Run experiment
    const results = await runExperiment(code);
    
    res.json({
      code,
      results
    });
  } catch (error) {
    console.error('Paper experiment error:', error);
    res.status(500).json({ error: 'Failed to process paper experiment' });
  }
});

module.exports = router;