const express = require('express');
const router = express.Router();
const { reviewPaper, getReviewHistory } = require('../controllers/reviewerController');

// POST /api/reviewer - Review a research paper
router.post('/reviewer', reviewPaper);

// GET /api/reviewer/history - Get review history
router.get('/reviewer/history', getReviewHistory);

module.exports = router;

