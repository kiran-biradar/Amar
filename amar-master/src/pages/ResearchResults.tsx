import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { PaperCard } from "@/components/PaperCard";
import { AgentIndicator } from "@/components/AgentIndicator";
import { ResearchGaps } from "@/components/ResearchGaps";
import { Button } from "@/components/ui/button";
import { LoadingDots } from "@/components/LoadingDots";
import { FileText, Network, FlaskConical } from "lucide-react";

interface Paper {
  title: string;
  summary: string;
  url: string;
  published?: string;
  source?: string;
}

interface Draft {
  abstract: string;
  methodology: string;
  results: string;
}

const ResearchResults = () => {
  const [papers, setPapers] = useState<Paper[]>([]);
  const [gaps, setGaps] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const topic = location.state?.topic || "AI Research";
  const draft = location.state?.draft as Draft | undefined;

  useEffect(() => {
    // If papers are passed from the previous page, use them
    if (location.state?.papers) {
      setPapers(location.state.papers);
      setIsLoading(false);
      
      // Analyze research gaps
      analyzeGaps(location.state.papers);
    } else {
      // Fallback to simulated data if needed
      setTimeout(() => {
        const mockPapers = [
          {
            title: "Advanced Neural Networks for Natural Language Processing",
            summary: "This paper explores cutting-edge neural network architectures designed for NLP tasks, demonstrating significant improvements in language understanding and generation capabilities.",
            url: "https://arxiv.org/abs/example1"
          },
          {
            title: "Multi-Agent Systems in Autonomous Research",
            summary: "A comprehensive study on implementing multi-agent architectures for automated research workflows, showcasing collaborative AI agents working in tandem to solve complex problems.",
            url: "https://arxiv.org/abs/example2"
          },
          {
            title: "Transformer Models and Their Applications",
            summary: "An in-depth analysis of transformer-based models and their wide-ranging applications across various domains, from computer vision to reinforcement learning.",
            url: "https://arxiv.org/abs/example3"
          }
        ];
        setPapers(mockPapers);
        setIsLoading(false);
        
        // Analyze research gaps
        analyzeGaps(mockPapers);
      }, 1500);
    }
  }, [location.state]);

  const analyzeGaps = async (paperList: Paper[]) => {
    setIsAnalyzing(true);
    try {
      const response = await fetch("http://localhost:3001/api/critic", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ papers: paperList }),
      });
      
      if (response.ok) {
        const data = await response.json();
        setGaps(data.gaps || []);
      }
    } catch (error) {
      console.error("Error analyzing gaps:", error);
      // Fallback gaps
      setGaps([
        "Limited work on real-time analysis of research papers.",
        "Lack of standardized benchmark datasets for comparison.",
        "Insufficient exploration of cross-domain research connections."
      ]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerateDraft = () => {
    navigate("/draft-generation", { state: { topic, papers, draft, gaps } });
  };

  const handleViewGraph = () => {
    navigate("/knowledge-graph", { state: { topic, papers, draft, gaps } });
  };

  const handleRunExperiment = (paper: Paper) => {
    // Navigate to the lab version with the selected paper
    navigate("/research-results-lab", { 
      state: { 
        topic, 
        papers, 
        draft, 
        gaps,
        selectedPaper: paper
      } 
    });
  };

  const agentSteps = [
    { name: "User", active: true },
    { name: "Searcher", active: true },
    { name: "Summarizer", active: true },
    { name: "Critic", active: isAnalyzing },
    { name: "Writer", active: false }
  ];

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-background via-background to-secondary/10">
      <div className="max-w-6xl mx-auto animate-fade-in">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 gradient-text">Research Results</h1>
          <p className="text-muted-foreground text-lg">
            Topic: <span className="text-foreground font-medium">{topic}</span>
          </p>
        </div>

        <AgentIndicator agents={agentSteps} />

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <LoadingDots />
            <p className="text-muted-foreground mt-4">Fetching research papers...</p>
          </div>
        ) : (
          <>
            <div className="space-y-6 mb-8">
              {papers.map((paper, index) => (
                <div key={index} className="relative">
                  <PaperCard
                    title={paper.title}
                    summary={paper.summary}
                    url={paper.url}
                    index={index}
                  />
                  <Button
                    onClick={() => handleRunExperiment(paper)}
                    className="absolute top-4 right-4 gradient-primary"
                    size="sm"
                  >
                    <FlaskConical className="w-4 h-4 mr-1" />
                    Experiment
                  </Button>
                </div>
              ))}
            </div>

            {isAnalyzing ? (
              <div className="flex flex-col items-center justify-center py-10">
                <LoadingDots />
                <p className="text-muted-foreground mt-4">Analyzing research gaps...</p>
              </div>
            ) : (
              <ResearchGaps gaps={gaps} />
            )}

            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Button
                onClick={handleGenerateDraft}
                className="h-14 px-8 text-lg font-semibold gradient-primary hover:opacity-90 transition-opacity glow-effect"
              >
                <FileText className="w-5 h-5 mr-2" />
                Generate Draft
              </Button>
              <Button
                onClick={handleViewGraph}
                variant="outline"
                className="h-14 px-8 text-lg font-semibold border-primary/30 hover:bg-primary/10"
              >
                <Network className="w-5 h-5 mr-2" />
                View Knowledge Graph
              </Button>
            </div>
          </>
        )}

        {/* Animated background elements */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />
        </div>
      </div>
    </div>
  );
};

export default ResearchResults;