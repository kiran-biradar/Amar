import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GlassCard } from "@/components/GlassCard";
import { LoadingDots } from "@/components/LoadingDots";
import { SessionMemory } from "@/components/SessionMemory";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Brain, History, Play, Database } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

interface AgentStatus {
  name: string;
  status: 'idle' | 'running' | 'completed' | 'error';
  logs: string[];
}

const ResearchLab = () => {
  const [topic, setTopic] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [agentStatus, setAgentStatus] = useState<Record<string, AgentStatus>>({});
  const [simulatedAgentStates, setSimulatedAgentStates] = useState<Record<string, string>>({});
  const [sessionId, setSessionId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Generate a unique session ID
    setSessionId(Math.random().toString(36).substring(2, 15));
    
    // Initialize agent states with professional statuses
    const initialStates = {
      'searcher': 'ready',
      'summarizer': 'analyzing',
      'critic': 'evaluating',
      'developer': 'coding',
      'experimenter': 'testing',
      'verifier': 'validating',
      'writer': 'drafting'
    };
    setSimulatedAgentStates(initialStates);
  }, []);

  const handleStartResearch = async () => {
    if (!topic.trim()) return;
    
    setIsLoading(true);
    
    try {
      const response = await fetch("http://localhost:3001/api/orchestrator/start", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic, sessionId }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to start research pipeline");
      }
      
      const data = await response.json();
      navigate("/research-results-lab", { state: { ...data, topic } });
    } catch (error) {
      console.error("Research pipeline error:", error);
      toast.error("Failed to start research pipeline. Please try again.");
      setIsLoading(false);
    }
  };

  const agentSteps = [
    { id: 'searcher', name: "Searcher", icon: "🔍" },
    { id: 'summarizer', name: "Summarizer", icon: "📝" },
    { id: 'critic', name: "Critic", icon: "🤔" },
    { id: 'developer', name: "Developer", icon: "🧑‍💻" },
    { id: 'experimenter', name: "Experimenter", icon: "🧪" },
    { id: 'verifier', name: "Verifier", icon: "🔍" },
    { id: 'writer', name: "Writer", icon: "✍️" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-yellow-500';
      case 'completed': return 'bg-green-500';
      case 'error': return 'bg-red-500';
      case 'ready': return 'bg-blue-500';
      case 'analyzing': return 'bg-purple-500';
      case 'evaluating': return 'bg-orange-500';
      case 'coding': return 'bg-green-400';
      case 'testing': return 'bg-cyan-500';
      case 'validating': return 'bg-indigo-500';
      case 'drafting': return 'bg-pink-500';
      default: return 'bg-primary';
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Session Memory Component */}
      <SessionMemory />
      
      {/* Animated background grid */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(72,209,204,0.1)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(72,209,204,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(72,209,204,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="max-w-6xl mx-auto animate-fade-in">
        <div className="text-center mb-12">
          <motion.div 
            className="inline-flex items-center justify-center w-24 h-24 mb-6 rounded-full bg-primary/20 animate-pulse-glow"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Brain className="w-12 h-12 text-primary" />
          </motion.div>
          <motion.h1 
            className="text-5xl font-bold mb-4 gradient-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            AMAR Research Lab
          </motion.h1>
          <motion.p 
            className="text-xl text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Autonomous Multi-Agent Researcher
          </motion.p>
          <motion.p 
            className="text-base text-muted-foreground mt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Automate your research workflow with AI agents
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main Input Panel */}
          <div>
            <GlassCard className="p-6">
              <h2 className="text-2xl font-bold mb-6 gradient-text">Start Research</h2>
              
              {isLoading ? (
                <div className="py-8">
                  <LoadingDots />
                  <p className="text-center text-muted-foreground mt-4">
                    Initializing research agents...
                  </p>
                  
                  {/* Agent Status Display */}
                  <div className="mt-8 space-y-3">
                    {agentSteps.map((agent, index) => (
                      <motion.div
                        key={agent.id}
                        className="flex items-center p-3 rounded-lg bg-background/50"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <span className="text-2xl mr-3">{agent.icon}</span>
                        <span className="font-medium">{agent.name} Agent</span>
                        <div className="ml-auto flex items-center">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(simulatedAgentStates[agent.id] || 'ready')} animate-pulse`} />
                          <span className="ml-2 text-sm text-muted-foreground capitalize">
                            {simulatedAgentStates[agent.id] || 'ready'}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); handleStartResearch(); }} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">
                      Research Topic
                    </label>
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
                    className="w-full h-14 text-lg font-semibold gradient-primary hover:opacity-90 transition-opacity"
                    disabled={!topic.trim()}
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Start Research Pipeline
                  </Button>
                </form>
              )}
            </GlassCard>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-muted-foreground text-sm">
          <p>Built with ❤️ by AMAR — Autonomous Multi-Agent Researcher</p>
        </div>
      </div>
    </div>
  );
};

export default ResearchLab;