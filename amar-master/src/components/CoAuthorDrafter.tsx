import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { GlassCard } from "@/components/GlassCard";
import { LoadingDots } from "@/components/LoadingDots";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { 
  PenTool, 
  Download, 
  FileText, 
  ChevronDown, 
  ChevronUp,
  BookOpen,
  BarChart3,
  Users,
  Target
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface DraftSection {
  abstract: string;
  introduction: string;
  literature_review: string;
  methodology: string;
  results: string;
  discussion: string;
  conclusion: string;
  references: string;
}

interface DraftData {
  sections: DraftSection;
  metadata: {
    word_count: number;
    citation_count: number;
    sections_completed: number;
  };
  citation_list: string[];
}

interface CoAuthorDrafterProps {
  initialTopic?: string;
  initialAbstracts?: string[];
}

export const CoAuthorDrafter = ({ 
  initialTopic = "", 
  initialAbstracts = [] 
}: CoAuthorDrafterProps) => {
  const [topic, setTopic] = useState(initialTopic);
  const [abstracts, setAbstracts] = useState(initialAbstracts.join('\n\n'));
  const [requirements, setRequirements] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [draft, setDraft] = useState<DraftData | null>(null);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const handleGenerateDraft = async () => {
    if (!topic.trim()) {
      toast.error("Please enter a research topic");
      return;
    }

    setIsGenerating(true);
    
    try {
      const abstractsArray = abstracts.split('\n\n').filter(abs => abs.trim().length > 0);
      
      const response = await fetch("http://localhost:3001/api/coauthor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          abstracts: abstractsArray,
          user_requirements: requirements
        }),
      });
      
      const data = await response.json();
      
      if (data.success || data.fallback_draft) {
        const draftData = data.draft || { 
          sections: data.fallback_draft.sections,
          metadata: data.fallback_draft.metadata,
          citation_list: data.fallback_draft.citation_list 
        };
        setDraft(draftData);
        toast.success("Research draft generated successfully!");
      } else {
        throw new Error(data.error || "Failed to generate draft");
      }
      
    } catch (error) {
      console.error("Draft generation error:", error);
      toast.error("Failed to generate draft. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportDraft = async (format: string) => {
    if (!draft) return;

    try {
      const response = await fetch("http://localhost:3001/api/coauthor/export", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          draft,
          format
        }),
      });
      
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `research_draft.${format === 'markdown' ? 'md' : format}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        toast.success(`Draft exported as ${format.toUpperCase()}`);
      } else {
        throw new Error('Export failed');
      }
      
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Failed to export draft. Please try again.");
    }
  };

  const toggleSection = (sectionKey: string) => {
    setOpenSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  const sectionIcons = {
    abstract: BookOpen,
    introduction: Target,
    literature_review: Users,
    methodology: BarChart3,
    results: BarChart3,
    discussion: Users,
    conclusion: Target,
    references: FileText
  };

  const getSectionTitle = (key: string) => {
    const titles: Record<string, string> = {
      abstract: "Abstract",
      introduction: "Introduction",
      literature_review: "Literature Review",
      methodology: "Methodology",
      results: "Results & Experiments",
      discussion: "Discussion",
      conclusion: "Conclusion",
      references: "References"
    };
    return titles[key] || key;
  };

  return (
    <div className="space-y-6">
      <GlassCard className="p-6">
        <div className="flex items-center mb-6">
          <PenTool className="w-6 h-6 mr-2 text-primary" />
          <h2 className="text-2xl font-bold gradient-text">AI Co-Author Mode</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Research Topic *</label>
            <Input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Enter your research topic (e.g., 'Federated Learning for Healthcare')"
              className="bg-background/50 border-primary/30"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Reference Abstracts (Optional)
              <span className="text-xs text-muted-foreground ml-2">
                Separate multiple abstracts with double line breaks
              </span>
            </label>
            <Textarea
              value={abstracts}
              onChange={(e) => setAbstracts(e.target.value)}
              placeholder="Paste abstracts of relevant papers here..."
              className="bg-background/50 border-primary/30 min-h-[120px]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Additional Requirements (Optional)</label>
            <Textarea
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Any specific requirements for the draft (methodology preferences, target journal, etc.)"
              className="bg-background/50 border-primary/30"
            />
          </div>

          <Button
            onClick={handleGenerateDraft}
            disabled={isGenerating || !topic.trim()}
            className="w-full gradient-primary h-12"
          >
            {isGenerating ? (
              <>
                <LoadingDots />
                <span className="ml-2">Generating Research Draft...</span>
              </>
            ) : (
              <>
                <PenTool className="w-5 h-5 mr-2" />
                Generate Research Draft
              </>
            )}
          </Button>
        </div>
      </GlassCard>

      <AnimatePresence>
        {draft && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold gradient-text">Generated Research Draft</h3>
                <div className="flex space-x-2">
                  <Button
                    onClick={() => handleExportDraft('markdown')}
                    variant="outline"
                    size="sm"
                    className="border-primary/30"
                  >
                    <Download className="w-4 h-4 mr-1" />
                    Markdown
                  </Button>
                  <Button
                    onClick={() => handleExportDraft('json')}
                    variant="outline"
                    size="sm"
                    className="border-primary/30"
                  >
                    <Download className="w-4 h-4 mr-1" />
                    JSON
                  </Button>
                </div>
              </div>

              {/* Draft Metadata */}
              <div className="flex flex-wrap gap-4 mb-6">
                <Badge variant="secondary">
                  {draft.metadata.word_count.toLocaleString()} words
                </Badge>
                <Badge variant="secondary">
                  {draft.metadata.citation_count} citations
                </Badge>
                <Badge variant="secondary">
                  {draft.metadata.sections_completed}/8 sections
                </Badge>
              </div>

              <Separator className="mb-6" />

              {/* Draft Sections */}
              <div className="space-y-4">
                {Object.entries(draft.sections).map(([sectionKey, content]) => {
                  const Icon = sectionIcons[sectionKey as keyof typeof sectionIcons] || FileText;
                  const isOpen = openSections[sectionKey];
                  
                  return (
                    <Collapsible key={sectionKey}>
                      <CollapsibleTrigger 
                        onClick={() => toggleSection(sectionKey)}
                        className="w-full"
                      >
                        <div className="flex items-center justify-between p-4 bg-background/30 rounded-lg hover:bg-background/50 transition-colors">
                          <div className="flex items-center">
                            <Icon className="w-5 h-5 mr-3 text-primary" />
                            <span className="font-medium">{getSectionTitle(sectionKey)}</span>
                          </div>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </div>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <div className="p-4 mt-2 bg-background/20 rounded-lg">
                          <div className="prose prose-sm max-w-none text-foreground">
                            <div className="whitespace-pre-wrap text-sm leading-relaxed">
                              {content}
                            </div>
                          </div>
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  );
                })}
              </div>

              {/* Citation Summary */}
              {draft.citation_list && draft.citation_list.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold mb-3">Citations Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {draft.citation_list.map((citation, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {citation}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

