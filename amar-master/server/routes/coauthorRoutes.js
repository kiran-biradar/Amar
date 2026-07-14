const express = require('express');
const router = express.Router();
const { generateDraft, getDraftHistory, exportDraft } = require('../controllers/coauthorController');

// POST /api/coauthor - Generate research draft
router.post('/coauthor', generateDraft);

// GET /api/coauthor/history - Get draft history  
router.get('/coauthor/history', getDraftHistory);

// POST /api/coauthor/export - Export draft in various formats
router.post('/coauthor/export', exportDraft);

module.exports = router;

