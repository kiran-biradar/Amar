const ReviewerAgent = require('../orchestrator/ReviewerAgent');

let reviewerAgent;

try {
  reviewerAgent = new ReviewerAgent();
} catch (error) {
  console.error('Failed to initialize ReviewerAgent:', error.message);
  reviewerAgent = null;
}

const reviewPaper = async (req, res) => {
  try {
    const { title, abstract, content } = req.body;

    if (!title || !abstract) {
      return res.status(400).json({ 
        error: 'Title and abstract are required' 
      });
    }

    if (!reviewerAgent) {
      return res.status(500).json({ 
        error: 'ReviewerAgent not available - check API key configuration' 
      });
    }

    console.log(`ReviewerAgent: Starting review for paper: ${title}`);

    const result = await reviewerAgent.reviewPaper({
      title,
      abstract,
      content
    });

    if (result.success) {
      console.log(`ReviewerAgent: Successfully reviewed paper with score: ${result.review.overall_score}`);
      res.json({
        success: true,
        review: result.review,
        timestamp: result.timestamp
      });
    } else {
      console.log(`ReviewerAgent: Review failed, using fallback`);
      res.json({
        success: false,
        error: result.error,
        fallback_review: result.fallback_review,
        message: 'Review completed with fallback mode due to API limitations'
      });
    }

  } catch (error) {
    console.error('Error in reviewPaper:', error);
    res.status(500).json({ 
      error: 'Internal server error during paper review',
      details: error.message 
    });
  }
};

const getReviewHistory = async (req, res) => {
  try {
    // In a real implementation, this would fetch from a database
    // For now, return empty array as placeholder
    res.json({
      success: true,
      reviews: [],
      message: 'Review history feature coming soon'
    });
  } catch (error) {
    console.error('Error in getReviewHistory:', error);
    res.status(500).json({ 
      error: 'Internal server error fetching review history' 
    });
  }
};

module.exports = {
  reviewPaper,
  getReviewHistory
};

