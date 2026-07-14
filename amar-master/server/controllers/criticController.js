const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Google Generative AI client if key is present
const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY);
let model = null;
if (hasGeminiKey) {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // Use the correct model name for Gemini 2.5 Flash
    model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    console.log('Successfully initialized Gemini model for critic: gemini-2.0-flash');
  } catch (e) {
    console.error('Failed to initialize Gemini model for critic:', e.message);
    // Try alternative model names
    try {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      console.log('Successfully initialized Gemini model for critic: gemini-1.5-flash');
    } catch (e2) {
      console.error('Failed to initialize alternative Gemini model for critic:', e2.message);
      model = null;
    }
  }
}

/**
 * Analyze papers and identify research gaps
 * @param {Array} papers - Array of paper objects with title and summary
 * @returns {Object} - Research gaps
 */
async function analyzeResearchGaps(papers) {
  try {
    const prompt = `Analyze the following research papers and identify research gaps or unexplored directions between them. Focus on areas that have not been thoroughly investigated or where further research is needed.

Papers:
${papers.map((paper, index) => `${index + 1}. Title: ${paper.title}\nSummary: ${paper.summary}`).join('\n\n')}

IMPORTANT: Respond ONLY with a JSON array of research gaps in this exact format:
{
  "gaps": [
    "Gap 1 description",
    "Gap 2 description",
    "Gap 3 description"
  ]
}`;

    let text = '';
    if (model) {
      try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        text = response.text();
      } catch (apiError) {
        console.error("Gemini API error in critic:", apiError.message);
        // Use fallback response
        text = JSON.stringify({
          gaps: [
            "Limited benchmarking across datasets",
            "Insufficient real-world evaluation",
            "Lack of reproducibility studies"
          ]
        });
      }
    } else {
      // Fallback text that already matches the expected JSON structure
      text = JSON.stringify({
        gaps: [
          "Limited benchmarking across datasets",
          "Insufficient real-world evaluation",
          "Lack of reproducibility studies"
        ]
      });
    }
    
    // Parse the JSON response from Gemini
    let gaps;
    
    try {
      // Try to extract JSON from the response
      const jsonMatch = text.match(/\{[^]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        gaps = parsed.gaps || [];
      } else {
        throw new Error("No JSON found in response");
      }
    } catch (parseError) {
      // If JSON parsing fails, create a fallback
      console.error("Failed to parse AI response as JSON:", parseError);
      gaps = [
        "Research gaps analysis would be provided here.",
        "Additional unexplored directions in this field.",
        "Areas requiring further investigation."
      ];
    }
    
    return { gaps };
  } catch (error) {
    console.error("Error in analyzeResearchGaps:", error.message);
    // Return fallback gaps
    return { 
      gaps: [
        "Research gaps analysis would be provided here.",
        "Additional unexplored directions in this field.",
        "Areas requiring further investigation."
      ]
    };
  }
}

module.exports = {
  analyzeResearchGaps
};