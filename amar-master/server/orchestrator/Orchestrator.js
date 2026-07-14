// server/orchestrator/Orchestrator.js
const { generateResearchSummary } = require('../controllers/researchController');
const { analyzeResearchGaps } = require('../controllers/criticController');
const { generateExperimentCode } = require('./DeveloperAgent');
const { runExperiment } = require('./ExperimenterAgent');
const { verifyResults } = require('./VerifierAgent');
const { generateFinalDraft } = require('./WriterAgent');

class Orchestrator {
  constructor() {
    this.agents = {
      searcher: { name: 'Searcher Agent', status: 'idle', logs: [] },
      summarizer: { name: 'Summarizer Agent', status: 'idle', logs: [] },
      critic: { name: 'Critic Agent', status: 'idle', logs: [] },
      developer: { name: 'Developer Agent', status: 'idle', logs: [] },
      experimenter: { name: 'Experimenter Agent', status: 'idle', logs: [] },
      verifier: { name: 'Verifier Agent', status: 'idle', logs: [] },
      writer: { name: 'Writer Agent', status: 'idle', logs: [] }
    };
    this.listeners = [];
  }

  // Add listener for real-time updates
  addListener(callback) {
    this.listeners.push(callback);
  }

  // Notify all listeners of updates
  notifyUpdate(agent, status, message) {
    // Check if agent exists before updating
    if (this.agents[agent]) {
      this.agents[agent].status = status;
      this.agents[agent].logs.push(message);
    }
    
    this.listeners.forEach(listener => {
      listener({
        agent,
        status,
        message,
        timestamp: new Date().toISOString()
      });
    });
  }

  // Main pipeline execution
  async runPipeline(topic) {
    try {
      // Reset agent statuses
      Object.keys(this.agents).forEach(agent => {
        this.agents[agent].status = 'idle';
        this.agents[agent].logs = [];
      });

      this.notifyUpdate('searcher', 'running', `Searching for papers on "${topic}"...`);

      // 1. Searcher Agent
      const { papers, draft } = await generateResearchSummary(topic);
      this.notifyUpdate('searcher', 'completed', `Found ${papers.length} papers`);

      // 2. Summarizer Agent
      this.notifyUpdate('summarizer', 'running', 'Summarizing research papers...');
      // In a full implementation, this would do more detailed summarization
      const summaries = papers.map(paper => ({
        title: paper.title,
        summary: paper.summary,
        url: paper.url
      }));
      this.notifyUpdate('summarizer', 'completed', 'Paper summaries generated');

      // 3. Critic Agent
      this.notifyUpdate('critic', 'running', 'Analyzing research gaps...');
      const { gaps } = await analyzeResearchGaps(papers);
      this.notifyUpdate('critic', 'completed', `Identified ${gaps.length} research gaps`);

      // 4. Developer Agent
      this.notifyUpdate('developer', 'running', 'Generating experiment code...');
      const code = await generateExperimentCode(topic, gaps);
      this.notifyUpdate('developer', 'completed', 'Experiment code generated');

      // 5. Experimenter Agent
      this.notifyUpdate('experimenter', 'running', 'Running experiment in sandbox...');
      const experimentResults = await runExperiment(code);
      this.notifyUpdate('experimenter', 'completed', 'Experiment completed successfully');

      // 6. Verifier Agent
      this.notifyUpdate('verifier', 'running', 'Verifying citations and results...');
      const verification = await verifyResults(papers, experimentResults);
      this.notifyUpdate('verifier', 'completed', 'Verification completed');

      // 7. Writer Agent
      this.notifyUpdate('writer', 'running', 'Generating final research draft...');
      const finalDraft = await generateFinalDraft({
        topic,
        papers,
        summaries,
        gaps,
        code,
        experimentResults,
        verification
      });
      this.notifyUpdate('writer', 'completed', 'Final draft generated');

      return {
        topic,
        papers,
        draft,
        gaps,
        code,
        experimentResults,
        verification,
        finalDraft
      };
    } catch (error) {
      this.notifyUpdate('searcher', 'error', `Pipeline failed: ${error.message}`);
      throw error;
    }
  }
}

module.exports = Orchestrator;