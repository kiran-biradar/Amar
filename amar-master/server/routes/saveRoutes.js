const express = require('express');
const router = express.Router();
const { saveProject, getSavedProjects } = require('../controllers/saveController');

/**
 * POST /api/save
 * Save a research project
 */
router.post('/save', async (req, res) => {
  try {
    const projectData = req.body;
    
    if (!projectData) {
      return res.status(400).json({ error: 'Project data is required' });
    }
    
    const savedProject = await saveProject(projectData);
    res.json(savedProject);
  } catch (error) {
    console.error('Save API error:', error);
    res.status(500).json({ error: 'Failed to save project' });
  }
});

/**
 * GET /api/projects
 * Get all saved projects
 */
router.get('/projects', async (req, res) => {
  try {
    const projects = await getSavedProjects();
    res.json(projects);
  } catch (error) {
    console.error('Projects API error:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

module.exports = router;