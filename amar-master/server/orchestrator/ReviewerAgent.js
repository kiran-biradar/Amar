const { GoogleGenerativeAI } = require('@google/generative-ai');

class ReviewerAgent {
  constructor() {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    console.log('Successfully initialized Gemini model for ReviewerAgent: gemini-2.0-flash');
  }

  async reviewPaper(paperData) {
    const { title, abstract, content = '' } = paperData;
    
    const prompt = `You are an expert research reviewer following IEEE/ACM standards.
Analyze this research paper and provide a comprehensive review.

Paper Title: ${title}

Abstract: ${abstract}

${content ? `Full Content: ${content}` : ''}

Rate the paper on these dimensions (1-10 scale):
- Novelty: How original and innovative is the work?
- Technical Soundness: Are the methods and analysis technically correct?
- Reproducibility: Can the work be reproduced based on the information provided?
- Clarity: How well-written and understandable is the paper?
- Impact: What is the potential impact on the field?

Provide your response in the following JSON format:
{
  "scores": {
    "novelty": number,
    "soundness": number,
    "reproducibility": number,
    "clarity": number,
    "impact": number
  },
  "overall_score": number,
  "review_summary": "string",
  "strengths": ["string1", "string2", "string3"],
  "weaknesses": ["string1", "string2"],
  "recommendations": "string"
}

Be objective, constructive, and provide specific feedback that would help improve the work.`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Try to parse JSON from the response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const reviewData = JSON.parse(jsonMatch[0]);
        
        // Calculate overall score if not provided
        if (!reviewData.overall_score) {
          const scores = reviewData.scores;
          reviewData.overall_score = Number(
            ((scores.novelty + scores.soundness + scores.reproducibility + scores.clarity + scores.impact) / 5).toFixed(1)
          );
        }
        
        return {
          success: true,
          review: reviewData,
          timestamp: new Date().toISOString()
        };
      } else {
        throw new Error('Could not parse review response as JSON');
      }
      
    } catch (error) {
      console.error('ReviewerAgent error:', error);
      return {
        success: false,
        error: error.message,
        fallback_review: this.generateFallbackReview(title, abstract)
      };
    }
  }

  generateFallbackReview(title, abstract) {
    // Simple fallback scoring based on abstract length and complexity
    const abstractLength = abstract ? abstract.length : 0;
    const hasKeywords = abstract && (
      abstract.toLowerCase().includes('novel') ||
      abstract.toLowerCase().includes('approach') ||
      abstract.toLowerCase().includes('method')
    );
    
    const baseScore = Math.min(Math.max(abstractLength / 200 * 5 + 3, 4), 8);
    const noveltyBonus = hasKeywords ? 1 : 0;
    
    return {
      scores: {
        novelty: Math.min(baseScore + noveltyBonus, 9),
        soundness: baseScore,
        reproducibility: baseScore - 1,
        clarity: baseScore + 0.5,
        impact: baseScore + noveltyBonus - 0.5
      },
      overall_score: Number((baseScore + noveltyBonus * 0.2).toFixed(1)),
      review_summary: "Automated review generated. This paper appears to present " + 
        (hasKeywords ? "novel contributions" : "standard approaches") + 
        " in the field. Manual review recommended for detailed assessment.",
      strengths: ["Well-structured abstract", "Clear research objectives"],
      weaknesses: ["Limited automated assessment available"],
      recommendations: "Consider manual peer review for comprehensive evaluation."
    };
  }
}

module.exports = ReviewerAgent;

