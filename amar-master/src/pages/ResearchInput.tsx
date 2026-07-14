import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GlassCard } from "@/components/GlassCard";
import { LoadingDots } from "@/components/LoadingDots";
import { AgentIndicator } from "@/components/AgentIndicator";
import { SavedProjects } from "@/components/SavedProjects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Brain, History } from "lucide-react";
import { toast } from "sonner";

interface Paper {
  title: string;
  summary: string;
  url: string;
}

interface Draft {
  abstract: string;
  methodology: string;
  results: string;
}

interface SavedProject {
  id: string;
  topic: string;
  timestamp: string;
  papers: Paper[];
  draft: Draft;
  gaps: string[];
}

const ResearchInput = () => {
  const [topic, setTopic] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsLoading(true);
    
    try {
      const response = await fetch("http://localhost:3001/api/research", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to generate research summary");
      }
      
      const data = await response.json();
      navigate("/research-results", { state: { topic, papers: data.papers, draft: data.draft } });
    } catch (error) {
      console.error("Research generation error:", error);
      toast.error("Failed to generate research. Please try again.");
      setIsLoading(false);
    }
  };

  const handleLoadProject = (project: SavedProject) => {
    navigate("/research-results", { 
      state: { 
        topic: project.topic, 
        papers: project.papers, 
        draft: project.draft,
        gaps: project.gaps
      } 
    });
  };

  const agentSteps = [
    { name: "User", active: true },
    { name: "Searcher", active: isLoading },
    { name: "Summarizer", active: isLoading },
    { name: "Critic", active: isLoading },
    { name: "Writer", active: isLoading }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-background via-background to-secondary/10">
      <div className="w-full max-w-2xl animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-primary/20 animate-pulse-glow">
            <Brain className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-5xl font-bold mb-4 gradient-text">
            AMAR
          </h1>
          <p className="text-xl text-muted-foreground">
            Autonomous Multi-Agent Researcher
          </p>
          <p className="text-base text-muted-foreground mt-2">
            Automate your research workflow with AI agents
          </p>
        </div>

        <GlassCard className="mb-6">
          {isLoading ? (
            <div className="py-8">
              <AgentIndicator agents={agentSteps} />
              <LoadingDots />
              <p className="text-center text-muted-foreground mt-4">
                AI agents are researching "{topic}"...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  type="text"
                  placeholder="Enter your research topic..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="h-14 text-lg bg-background/50 border-primary/30 focus:border-primary focus:ring-primary"
                />
              </div>
              <Button
                type="submit"
                className="w-full h-12 text-lg font-semibold gradient-primary hover:opacity-90 transition-opacity"
                disabled={!topic.trim()}
              >
                Start Research
              </Button>
            </form>
          )}
        </GlassCard>

        <div className="flex justify-center mb-6">
          <Button
            variant="outline"
            onClick={() => setShowHistory(!showHistory)}
            className="border-primary/30 hover:bg-primary/10"
          >
            <History className="w-4 h-4 mr-2" />
            {showHistory ? "Hide" : "Show"} Saved Projects
          </Button>
        </div>

        {showHistory && (
          <SavedProjects onLoadProject={handleLoadProject} />
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-muted-foreground text-sm">
          <p>Built with ❤️ by AMAR — Autonomous Multi-Agent Researcher</p>
        </div>
      </div>
    </div>
  );
};

export default ResearchInput;