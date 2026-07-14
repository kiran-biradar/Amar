import { useState, useEffect } from "react";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { format } from "date-fns";

interface SavedProject {
  id: string;
  topic: string;
  timestamp: string;
  papers: { title: string; summary: string; url: string }[];
  draft: { abstract: string; methodology: string; results: string };
  gaps: string[];
}

interface SavedProjectsProps {
  onLoadProject: (project: SavedProject) => void;
}

export const SavedProjects = ({ onLoadProject }: SavedProjectsProps) => {
  const [savedProjects, setSavedProjects] = useState<SavedProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real implementation, this would fetch from Firebase
    // For now, we'll use mock data
    const mockProjects: SavedProject[] = [
      {
        id: "1",
        topic: "Federated Learning in Healthcare",
        timestamp: "2025-10-18T14:30:00Z",
        papers: [
          {
            title: "Privacy-Preserving Medical Data Sharing",
            summary: "A novel approach to sharing medical data while preserving patient privacy.",
            url: "https://arxiv.org/abs/example1"
          }
        ],
        draft: {
          abstract: "This research explores privacy-preserving techniques in healthcare.",
          methodology: "We used federated learning approaches with differential privacy.",
          results: "Achieved 95% accuracy with strong privacy guarantees."
        },
        gaps: [
          "Limited work on real-time federated learning in healthcare.",
          "Lack of energy-efficient aggregation protocols."
        ]
      },
      {
        id: "2",
        topic: "Transformers for Code Generation",
        timestamp: "2025-10-17T09:15:00Z",
        papers: [
          {
            title: "CodeT5: Identifier-aware Unified Pre-trained Encoder-Decoder Models",
            summary: "A unified approach to code understanding and generation.",
            url: "https://arxiv.org/abs/example2"
          }
        ],
        draft: {
          abstract: "This research explores transformer models for code generation tasks.",
          methodology: "We fine-tuned CodeT5 on multiple programming languages.",
          results: "Outperformed baseline models by 15% on code completion tasks."
        },
        gaps: [
          "No standardized benchmark datasets for comparison.",
          "Limited work on cross-language code generation."
        ]
      }
    ];

    setSavedProjects(mockProjects);
    setLoading(false);
  }, []);

  const handleLoadProject = (project: SavedProject) => {
    onLoadProject(project);
  };

  if (loading) {
    return <div>Loading saved projects...</div>;
  }

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4 gradient-text">Saved Projects</h2>
      {savedProjects.length === 0 ? (
        <GlassCard className="p-6 text-center">
          <p className="text-muted-foreground">No saved projects yet.</p>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedProjects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="p-4 h-full hover:scale-[1.02] transition-transform duration-300">
                <h3 className="text-lg font-bold text-secondary mb-2">{project.topic}</h3>
                <p className="text-muted-foreground text-sm mb-3">
                  {format(new Date(project.timestamp), "MMM d, yyyy 'at' h:mm a")}
                </p>
                <p className="text-foreground text-sm mb-4 line-clamp-2">
                  {project.draft.abstract || "No abstract available"}
                </p>
                <Button
                  onClick={() => handleLoadProject(project)}
                  variant="outline"
                  className="w-full border-primary/30 hover:bg-primary/10"
                >
                  Load Research
                </Button>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};