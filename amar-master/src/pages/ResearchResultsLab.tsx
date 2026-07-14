import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GlassCard } from "@/components/GlassCard";
import { AgentConsole } from "@/components/AgentConsole";
import { Button } from "@/components/ui/button";
import { LoadingDots } from "@/components/LoadingDots";
import { 
  FileText, 
  Network, 
  Code, 
  BarChart3, 
  CheckCircle, 
  AlertTriangle,
  Download,
  Play,
  FlaskConical,
  PenTool
} from "lucide-react";
import { motion } from "framer-motion";
import { ExportButtons } from "@/components/ExportButtons";
import { PaperExperimentPanel } from "@/components/PaperExperimentPanel";
import { CoAuthorDrafter } from "@/components/CoAuthorDrafter";
import { PaperReviewer } from "@/components/PaperReviewer";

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

interface Verification {
  citations_verified: number;
  total_citations: number;
  verification_score: number;
  results_verified: boolean;
  notes: string[];
}

interface ExperimentResults {
  success: boolean;
  logs: string[];
  metrics: {
    accuracy: number;
    executionTime: number;
    memoryUsage: string;
  };
  code: string;
}

const ResearchResultsLab = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const {
    topic,
    papers,
    draft,
    gaps,
    code,
    experimentResults,
    verification,
    finalDraft,
    selectedPaper
  } = location.state || {};
  
  const [activeTab, setActiveTab] = useState("overview");
  const [isReproducing, setIsReproducing] = useState(false);
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const [selectedPaperState, setSelectedPaperState] = useState<Paper | null>(selectedPaper || null);
  const [experimentResultsMap, setExperimentResultsMap] = useState<Record<string, any>>({});

  useEffect(() => {
    // If a paper was selected from the previous page, switch to the experiment tab
    if (selectedPaper) {
      setSelectedPaperState(selectedPaper);
      setActiveTab("paper-experiment");
    }
  }, [selectedPaper]);

  const handleReproduceExperiment = async () => {
    setIsReproducing(true);
    // Simulate experiment reproduction
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsReproducing(false);
    // In a real implementation, this would re-run the experiment
  };

  const handlePaperSelect = (paper: Paper) => {
    setSelectedPaperState(paper);
    setActiveTab("paper-experiment");
  };

  const handleExperimentComplete = (paperTitle: string, result: any) => {
    setExperimentResultsMap(prev => ({
      ...prev,
      [paperTitle]: result
    }));
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: <FileText className="w-4 h-4" /> },
    { id: "papers", label: "Papers", icon: <FileText className="w-4 h-4" /> },
    { id: "gaps", label: "Research Gaps", icon: <AlertTriangle className="w-4 h-4" /> },
    { id: "coauthor", label: "AI Co-Author", icon: <PenTool className="w-4 h-4" /> },
    { id: "code", label: "Code", icon: <Code className="w-4 h-4" /> },
    { id: "results", label: "Results", icon: <BarChart3 className="w-4 h-4" /> },
    { id: "verification", label: "Verification", icon: <CheckCircle className="w-4 h-4" /> },
    { id: "draft", label: "Final Draft", icon: <FileText className="w-4 h-4" /> },
    { id: "paper-experiment", label: "Paper Experiment", icon: <FlaskConical className="w-4 h-4" /> },
  ];

  if (!topic) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <GlassCard className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">No Research Data</h2>
          <p className="text-muted-foreground mb-6">Please start a research session first.</p>
          <Button onClick={() => navigate("/")}>Start Research</Button>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Agent Console */}
      <AgentConsole 
        sessionId="current-session" 
        isOpen={isConsoleOpen} 
        onToggle={() => setIsConsoleOpen(!isConsoleOpen)} 
      />
      
      <div className="max-w-7xl mx-auto animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <motion.h1 
            className="text-4xl font-bold mb-2 gradient-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Research Results
          </motion.h1>
          <motion.p 
            className="text-muted-foreground text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Topic: <span className="text-foreground font-medium">{topic}</span>
          </motion.p>
        </div>

        {/* Tab Navigation */}
        <motion.div 
          className="flex flex-wrap gap-2 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "outline"}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 ${
                activeTab === tab.id 
                  ? "gradient-primary" 
                  : "border-primary/30 hover:bg-primary/10"
              }`}
            >
              {tab.icon}
              {tab.label}
            </Button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <GlassCard className="p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-primary" />
                  Research Summary
                </h3>
                <p className="text-muted-foreground">
                  Analyzed {papers?.length || 0} papers and identified {gaps?.length || 0} research gaps.
                </p>
              </GlassCard>
              
              <GlassCard className="p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <Code className="w-5 h-5 mr-2 text-primary" />
                  Experiment
                </h3>
                <p className="text-muted-foreground">
                  {experimentResults?.success ? "Successfully executed" : "Execution pending"}
                </p>
              </GlassCard>
              
              <GlassCard className="p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-primary" />
                  Verification
                </h3>
                <p className="text-muted-foreground">
                  {verification?.verification_score ? `${(verification.verification_score * 100).toFixed(0)}% verified` : "Pending"}
                </p>
              </GlassCard>
            </div>
          )}

          {activeTab === "papers" && papers && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold gradient-text">Research Papers</h2>
              {papers.map((paper: Paper, index: number) => (
                <GlassCard key={index} className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1 mr-4">
                      <h3 className="text-xl font-bold mb-2 text-secondary">{paper.title}</h3>
                      <p className="text-muted-foreground mb-4">{paper.summary}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {paper.source && <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs">{paper.source}</span>}
                        {paper.published && <span className="bg-secondary/10 text-secondary px-2 py-1 rounded text-xs">{paper.published}</span>}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button 
                        onClick={() => handlePaperSelect(paper)}
                        className="gradient-primary whitespace-nowrap"
                      >
                        <FlaskConical className="w-4 h-4 mr-2" />
                        Experiment
                      </Button>
                      <PaperReviewer paper={{ title: paper.title, summary: paper.summary, url: paper.url }} />
                    </div>
                  </div>
                  <a 
                    href={paper.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 inline-flex items-center"
                  >
                    View Paper →
                  </a>
                </GlassCard>
              ))}
            </div>
          )}

          {activeTab === "gaps" && gaps && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold gradient-text">Research Gaps</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {gaps.map((gap: string, index: number) => (
                  <GlassCard key={index} className="p-4">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mr-3 mt-1">
                        <span className="text-primary text-sm font-bold">{index + 1}</span>
                      </div>
                      <p className="text-foreground">{gap}</p>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          )}

          {activeTab === "code" && code && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold gradient-text">Generated Code</h2>
                <Button 
                  onClick={handleReproduceExperiment}
                  disabled={isReproducing}
                  className="gradient-primary"
                >
                  {isReproducing ? (
                    <>
                      <LoadingDots />
                      Running...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Reproduce
                    </>
                  )}
                </Button>
              </div>
              <GlassCard className="p-6">
                <pre className="bg-black/20 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{code}</code>
                </pre>
              </GlassCard>
            </div>
          )}

          {activeTab === "results" && experimentResults && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold gradient-text">Experiment Results</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GlassCard className="p-6 text-center">
                  <BarChart3 className="w-10 h-10 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold text-primary">
                    {(experimentResults.metrics?.accuracy * 100).toFixed(2)}%
                  </div>
                  <div className="text-muted-foreground">Accuracy</div>
                </GlassCard>
                <GlassCard className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary">
                    {experimentResults.metrics?.executionTime.toFixed(2)}s
                  </div>
                  <div className="text-muted-foreground">Execution Time</div>
                </GlassCard>
                <GlassCard className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary">
                    {experimentResults.metrics?.memoryUsage}
                  </div>
                  <div className="text-muted-foreground">Memory Usage</div>
                </GlassCard>
              </div>
              <GlassCard className="p-6">
                <h3 className="text-xl font-bold mb-4">Execution Logs</h3>
                <div className="space-y-2">
                  {experimentResults.logs?.map((log: string, index: number) => (
                    <div key={index} className="font-mono text-sm p-2 bg-black/10 rounded">
                      {log}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          )}

          {activeTab === "verification" && verification && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold gradient-text">Verification Report</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GlassCard className="p-6">
                  <h3 className="text-xl font-bold mb-4">Citation Verification</h3>
                  <div className="flex items-center justify-between mb-2">
                    <span>Verified Citations</span>
                    <span className="font-bold">{verification.citations_verified}/{verification.total_citations}</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2.5">
                    <div 
                      className="bg-primary h-2.5 rounded-full" 
                      style={{ width: `${verification.verification_score * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-right mt-1 text-sm text-muted-foreground">
                    {(verification.verification_score * 100).toFixed(0)}% verified
                  </div>
                </GlassCard>
                <GlassCard className="p-6">
                  <h3 className="text-xl font-bold mb-4">Results Verification</h3>
                  <div className="flex items-center">
                    {verification.results_verified ? (
                      <CheckCircle className="w-8 h-8 text-green-500 mr-2" />
                    ) : (
                      <AlertTriangle className="w-8 h-8 text-yellow-500 mr-2" />
                    )}
                    <span className={verification.results_verified ? "text-green-500" : "text-yellow-500"}>
                      {verification.results_verified ? "Verified" : "Needs Review"}
                    </span>
                  </div>
                </GlassCard>
              </div>
              {verification.notes && verification.notes.length > 0 && (
                <GlassCard className="p-6">
                  <h3 className="text-xl font-bold mb-4">Verification Notes</h3>
                  <ul className="space-y-2">
                    {verification.notes.map((note: string, index: number) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mr-2 mt-1">
                          <span className="text-primary text-xs">•</span>
                        </div>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              )}
            </div>
          )}

          {activeTab === "draft" && finalDraft && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold gradient-text">Final Research Draft</h2>
                <ExportButtons 
                  data={{
                    topic,
                    papers: papers || [],
                    draft: draft || { abstract: "", methodology: "", results: "" },
                    gaps: gaps || []
                  }} 
                />
              </div>
              <GlassCard className="p-6">
                <div className="prose prose-invert max-w-none">
                  <h2>Abstract</h2>
                  <p>{finalDraft.abstract}</p>
                  
                  <h2>Introduction</h2>
                  <p>{finalDraft.introduction}</p>
                  
                  <h2>Related Work</h2>
                  <p>{finalDraft.related_work}</p>
                  
                  <h2>Methodology</h2>
                  <p>{finalDraft.methodology}</p>
                  
                  <h2>Results</h2>
                  <p>{finalDraft.results}</p>
                  
                  <h2>Discussion</h2>
                  <p>{finalDraft.discussion}</p>
                  
                  <h2>Conclusion</h2>
                  <p>{finalDraft.conclusion}</p>
                </div>
              </GlassCard>
            </div>
          )}

          {activeTab === "coauthor" && (
            <div className="space-y-6">
              <CoAuthorDrafter 
                initialTopic={topic}
                initialAbstracts={papers ? papers.map((p: Paper) => p.summary) : []}
              />
            </div>
          )}

          {activeTab === "paper-experiment" && selectedPaperState && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold gradient-text">Paper Experiment</h2>
                <Button 
                  variant="outline"
                  onClick={() => setActiveTab("papers")}
                >
                  Back to Papers
                </Button>
              </div>
              <PaperExperimentPanel 
                paper={selectedPaperState} 
                onExperimentComplete={(result) => handleExperimentComplete(selectedPaperState.title, result)}
              />
            </div>
          )}
        </motion.div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="border-primary/30 hover:bg-primary/10"
          >
            New Research
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResearchResultsLab;