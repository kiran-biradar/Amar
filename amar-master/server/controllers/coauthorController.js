const CoAuthorAgent = require('../orchestrator/CoAuthorAgent');

let coAuthorAgent;

try {
  coAuthorAgent = new CoAuthorAgent();
} catch (error) {
  console.error('Failed to initialize CoAuthorAgent:', error.message);
  coAuthorAgent = null;
}

const generateDraft = async (req, res) => {
  try {
    const { topic, abstracts, experiment_results, user_requirements } = req.body;

    if (!topic) {
      return res.status(400).json({ 
        error: 'Research topic is required' 
      });
    }

    if (!coAuthorAgent) {
      return res.status(500).json({ 
        error: 'CoAuthorAgent not available - check API key configuration' 
      });
    }

    console.log(`CoAuthorAgent: Starting draft generation for topic: ${topic}`);

    const result = await coAuthorAgent.generateDraft({
      topic,
      abstracts: abstracts || [],
      experiment_results: experiment_results || '',
      user_requirements: user_requirements || ''
    });

    if (result.success) {
      console.log(`CoAuthorAgent: Successfully generated draft with ${result.draft.metadata.word_count} words`);
      res.json({
        success: true,
        draft: result.draft,
        timestamp: result.timestamp,
        topic: result.topic
      });
    } else {
      console.log(`CoAuthorAgent: Draft generation failed, using fallback`);
      res.json({
        success: false,
        error: result.error,
        fallback_draft: result.fallback_draft,
        message: 'Draft completed with fallback mode due to API limitations'
      });
    }

  } catch (error) {
    console.error('Error in generateDraft:', error);
    res.status(500).json({ 
      error: 'Internal server error during draft generation',
      details: error.message 
    });
  }
};

const getDraftHistory = async (req, res) => {
  try {
    // In a real implementation, this would fetch from a database
    // For now, return empty array as placeholder
    res.json({
      success: true,
      drafts: [],
      message: 'Draft history feature coming soon'
    });
  } catch (error) {
    console.error('Error in getDraftHistory:', error);
    res.status(500).json({ 
      error: 'Internal server error fetching draft history' 
    });
  }
};

const exportDraft = async (req, res) => {
  try {
    const { draft, format } = req.body;

    if (!draft || !format) {
      return res.status(400).json({ 
        error: 'Draft data and format are required' 
      });
    }

    // For now, return the draft in requested format
    // In a real implementation, this would convert to PDF/DOCX
    let exportedContent = '';
    
    if (format === 'markdown') {
      exportedContent = convertToMarkdown(draft);
      res.setHeader('Content-Type', 'text/markdown');
      res.setHeader('Content-Disposition', 'attachment; filename="research_draft.md"');
    } else if (format === 'json') {
      exportedContent = JSON.stringify(draft, null, 2);
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', 'attachment; filename="research_draft.json"');
    } else {
      return res.status(400).json({ 
        error: 'Unsupported format. Use "markdown" or "json"' 
      });
    }

    res.send(exportedContent);

  } catch (error) {
    console.error('Error in exportDraft:', error);
    res.status(500).json({ 
      error: 'Internal server error during draft export' 
    });
  }
};

function convertToMarkdown(draft) {
  const sections = draft.sections || draft.fallback_draft?.sections || {};
  
  let markdown = `# Research Paper Draft\n\n`;
  
  if (sections.abstract) {
    markdown += `## Abstract\n\n${sections.abstract}\n\n`;
  }
  
  if (sections.introduction) {
    markdown += `## Introduction\n\n${sections.introduction}\n\n`;
  }
  
  if (sections.literature_review) {
    markdown += `## Literature Review\n\n${sections.literature_review}\n\n`;
  }
  
  if (sections.methodology) {
    markdown += `## Methodology\n\n${sections.methodology}\n\n`;
  }
  
  if (sections.results) {
    markdown += `## Results\n\n${sections.results}\n\n`;
  }
  
  if (sections.discussion) {
    markdown += `## Discussion\n\n${sections.discussion}\n\n`;
  }
  
  if (sections.conclusion) {
    markdown += `## Conclusion\n\n${sections.conclusion}\n\n`;
  }
  
  if (sections.references) {
    markdown += `## References\n\n${sections.references}\n\n`;
  }
  
  return markdown;
}

module.exports = {
  generateDraft,
  getDraftHistory,
  exportDraft
};

