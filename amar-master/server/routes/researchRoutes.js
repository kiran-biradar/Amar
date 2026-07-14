const express = require('express');
const router = express.Router();
const { generateResearchSummary } = require('../controllers/researchController');

/**
 * POST /api/research
 * Generate research summary based on topic
 */
router.post('/research', async (req, res) => {
  try {
    const { topic } = req.body;
    
    if (!topic) {
      return res.status(400).json({ error: 'Topic is required' });
    }
    
    const result = await generateResearchSummary(topic);
    res.json(result);
  } catch (error) {
    console.error('Research API error:', error);
    res.status(500).json({ error: 'Failed to generate research summary' });
  }
});

module.exports = router;