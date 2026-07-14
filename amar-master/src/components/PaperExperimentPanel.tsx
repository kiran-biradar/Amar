import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  Play, 
  Loader2, 
  Code, 
  BarChart3, 
  Download,
  AlertCircle
} from "lucide-react";
import { motion } from "framer-motion";

interface Paper {
  title: string;
  summary: string;
  url: string;
  published?: string;
  source?: string;
}

interface ExperimentResult {
  success: boolean;
  logs: string[];
  metrics: {
    accuracy: number;
    executionTime: number;
    memoryUsage: string;
  };
  code: string;
}

interface PaperExperimentPanelProps {
  paper: Paper;
  onExperimentComplete?: (result: ExperimentResult) => void;
}

export function PaperExperimentPanel({ paper, onExperimentComplete }: PaperExperimentPanelProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [experimentCode, setExperimentCode] = useState("");
  const [experimentResult, setExperimentResult] = useState<ExperimentResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateExperiment = async () => {
    setIsGenerating(true);
    setError(null);
    
    try {
      const response = await fetch("http://localhost:3001/api/experiment/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: paper.title,
          abstract: paper.summary,
          keywords: [] // We don't have keywords in the current data structure
        }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to generate experiment code");
      }
      
      const data = await response.json();
      setExperimentCode(data.code);
    } catch (err) {
      setError("Failed to generate experiment code. Please try again.");
      console.error("Error generating experiment:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRunExperiment = async () => {
    if (!experimentCode) return;
    
    setIsRunning(true);
    setError(null);
    
    try {
      const response = await fetch("http://localhost:3001/api/experiment/run", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code: experimentCode }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to run experiment");
      }
      
      const result: ExperimentResult = await response.json();
      setExperimentResult(result);
      
      if (onExperimentComplete) {
        onExperimentComplete(result);
      }
    } catch (err) {
      setError("Failed to run experiment. Please try again.");
      console.error("Error running experiment:", err);
    } finally {
      setIsRunning(false);
    }
  };

  const handleReRunExperiment = async () => {
    // First regenerate the code, then run it
    await handleGenerateExperiment();
    setTimeout(handleRunExperiment, 1000); // Small delay to ensure code is generated
  };

  const handleDownloadCode = () => {
    if (!experimentCode) return;
    
    const blob = new Blob([experimentCode], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${paper.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_experiment.py`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="w-5 h-5" />
            Paper Experiment Generator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{paper.source || "arXiv"}</Badge>
            {paper.published && <Badge variant="outline">{paper.published}</Badge>}
          </div>
          
          <div className="bg-secondary/50 p-4 rounded-lg">
            <h3 className="font-bold text-lg mb-2">{paper.title}</h3>
            <p className="text-muted-foreground text-sm line-clamp-3">{paper.summary}</p>
          </div>
          
          {error && (
            <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}
          
          <div className="flex flex-wrap gap-2">
            <Button 
              onClick={handleGenerateExperiment}
              disabled={isGenerating || isRunning}
              className="gradient-primary"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Code className="w-4 h-4 mr-2" />
                  Generate Experiment
                </>
              )}
            </Button>
            
            {experimentCode && (
              <>
                <Button 
                  onClick={handleRunExperiment}
                  disabled={isRunning}
                  className="gradient-primary"
                >
                  {isRunning ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Running...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Run Experiment
                    </>
                  )}
                </Button>
                
                <Button 
                  variant="outline"
                  onClick={handleReRunExperiment}
                  disabled={isGenerating || isRunning}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Re-run
                </Button>
                
                <Button 
                  variant="outline"
                  onClick={handleDownloadCode}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Code
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
      
      {experimentCode && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="w-5 h-5" />
              Generated Code
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-black/20 p-4 rounded-lg overflow-x-auto text-sm max-h-96 overflow-y-auto">
              <code>{experimentCode}</code>
            </pre>
          </CardContent>
        </Card>
      )}
      
      {experimentResult && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Experiment Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-primary/10 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-primary">
                  {(experimentResult.metrics.accuracy * 100).toFixed(2)}%
                </div>
                <div className="text-muted-foreground">Accuracy</div>
              </div>
              <div className="bg-primary/10 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-primary">
                  {experimentResult.metrics.executionTime.toFixed(2)}s
                </div>
                <div className="text-muted-foreground">Execution Time</div>
              </div>
              <div className="bg-primary/10 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-primary">
                  {experimentResult.metrics.memoryUsage}
                </div>
                <div className="text-muted-foreground">Memory Usage</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-2">Execution Logs</h4>
              <div className="bg-black/10 p-3 rounded-lg space-y-1 max-h-40 overflow-y-auto">
                {experimentResult.logs.map((log, index) => (
                  <div key={index} className="font-mono text-sm">
                    {log}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end">
              <Button 
                variant="outline"
                onClick={handleDownloadCode}
              >
                <Download className="w-4 h-4 mr-2" />
                Download Code
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}