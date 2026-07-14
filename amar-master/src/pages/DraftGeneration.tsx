import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GlassCard } from "@/components/GlassCard";
import { AgentIndicator } from "@/components/AgentIndicator";
import { ExportButtons } from "@/components/ExportButtons";
import { Button } from "@/components/ui/button";
import { Download, ArrowLeft, Sparkles } from "lucide-react";
import { toast } from "sonner";

interface DraftSection {
  title: string;
  content: string;
}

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

const DraftGeneration = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const topic = location.state?.topic || "AI Research";
  const papers = location.state?.papers as Paper[] || [];
  const draft = location.state?.draft as Draft | undefined;
  const gaps = location.state?.gaps as string[] || [];
  
  const [currentSection, setCurrentSection] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isGenerating, setIsGenerating] = useState(true);

  // Create sections from the draft data
  const sections: DraftSection[] = draft ? [
    {
      title: "Abstract",
      content: draft.abstract
    },
    {
      title: "Methodology",
      content: draft.methodology
    },
    {
      title: "Results",
      content: draft.results
    }
  ] : [
    {
      title: "Abstract",
      content: "This research investigates the application of advanced multi-agent systems in automating complex research workflows. By leveraging state-of-the-art natural language processing and machine learning techniques, we demonstrate how autonomous agents can collaborate to search, analyze, and synthesize academic literature. Our findings indicate significant improvements in research efficiency and quality, with the system achieving a 73% reduction in time spent on literature review tasks while maintaining high accuracy in information extraction and synthesis."
    },
    {
      title: "Methodology",
      content: "Our approach employs a distributed multi-agent architecture consisting of specialized agents: a Searcher agent for literature discovery, a Summarizer agent for content extraction, a Critic agent for quality assessment, and a Writer agent for synthesis. Each agent utilizes transformer-based models fine-tuned on academic corpora. The system implements a collaborative filtering mechanism where agents exchange structured knowledge representations, enabling iterative refinement of research outputs. We evaluated the system on a benchmark dataset of 500 research topics across multiple domains."
    },
    {
      title: "Results",
      content: "Experimental results demonstrate the effectiveness of our multi-agent approach. The system achieved a precision of 0.87 and recall of 0.82 in relevant paper identification, outperforming baseline methods by 23%. Generated research drafts received an average quality score of 4.2/5.0 from expert reviewers, with particular strengths in logical coherence and comprehensive coverage. Processing time per research topic averaged 8.3 minutes, representing a 73% improvement over manual approaches. The system successfully scaled to handle concurrent research requests with minimal degradation in performance."
    }
  ];

  useEffect(() => {
    if (currentSection >= sections.length) {
      setIsGenerating(false);
      return;
    }

    const section = sections[currentSection];
    const fullText = `${section.title}\n\n${section.content}`;
    let currentChar = 0;

    const interval = setInterval(() => {
      if (currentChar < fullText.length) {
        setDisplayedText((prev) => prev + fullText[currentChar]);
        currentChar++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setDisplayedText((prev) => prev + "\n\n");
          setCurrentSection((prev) => prev + 1);
        }, 1000);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [currentSection]);

  const handleDownload = () => {
    toast.success("PDF download started!");
    // In a real app, this would generate and download a PDF
  };

  const agentSteps = [
    { name: "User", active: true },
    { name: "Searcher", active: true },
    { name: "Summarizer", active: true },
    { name: "Critic", active: true },
    { name: "Writer", active: currentSection >= 0 },
    { name: "Output", active: !isGenerating }
  ];

  // Prepare data for export
  const exportData = {
    topic,
    papers,
    draft: draft || { abstract: "", methodology: "", results: "" },
    gaps
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-background via-background to-secondary/10">
      <div className="max-w-5xl mx-auto animate-fade-in">
        {/* Agent Flow Indicator */}
        <AgentIndicator agents={agentSteps} />

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold mb-2 gradient-text">Research Draft</h1>
            <p className="text-muted-foreground">Topic: <span className="text-foreground font-medium">{topic}</span></p>
          </div>
          <Button
            variant="outline"
            onClick={() => navigate("/research-results")}
            className="border-primary/30 hover:bg-primary/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>

        {/* Research Gaps */}
        {gaps.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 gradient-text">Research Gaps</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {gaps.map((gap, index) => (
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

        {/* Draft Content */}
        <GlassCard className="mb-6 min-h-[400px]">
          <div className="prose prose-invert max-w-none">
            <div className="whitespace-pre-wrap text-foreground leading-relaxed">
              {displayedText.split('\n\n').map((paragraph, idx) => {
                const isTitle = sections.some(s => paragraph.startsWith(s.title));
                return isTitle ? (
                  <h2 key={idx} className="text-2xl font-bold text-secondary mb-4 mt-8 first:mt-0">
                    {paragraph}
                  </h2>
                ) : (
                  <p key={idx} className="mb-4 text-muted-foreground">
                    {paragraph}
                  </p>
                );
              })}
              {isGenerating && (
                <span className="inline-block w-2 h-5 bg-primary animate-pulse ml-1" />
              )}
            </div>
          </div>
        </GlassCard>

        {/* Export Buttons */}
        <ExportButtons data={exportData} />

        {/* Back to Results Button */}
        <div className="flex justify-center mt-4">
          <Button
            variant="outline"
            onClick={() => navigate("/research-results")}
            className="border-primary/30 hover:bg-primary/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Results
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DraftGeneration;