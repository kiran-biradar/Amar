const express = require('express');
const router = express.Router();
const { analyzeResearchGaps } = require('../controllers/criticController');

/**
 * POST /api/critic
 * Analyze papers and identify research gaps
 */
router.post('/critic', async (req, res) => {
  try {
    const { papers } = req.body;
    
    if (!papers || !Array.isArray(papers) || papers.length === 0) {
      return res.status(400).json({ error: 'Papers array is required' });
    }
    
    const result = await analyzeResearchGaps(papers);
    res.json(result);
  } catch (error) {
    console.error('Critic API error:', error);
    res.status(500).json({ error: 'Failed to analyze research gaps' });
  }
});

module.exports = router;