import { ExternalLink } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { PaperReviewer } from "./PaperReviewer";

interface PaperCardProps {
  title: string;
  summary: string;
  url: string;
  index: number;
}

export const PaperCard = ({ title, summary, url, index }: PaperCardProps) => {
  return (
    <GlassCard className="animate-slide-up hover:scale-[1.02] transition-transform duration-300" style={{ animationDelay: `${index * 0.1}s` }}>
      <h3 className="text-xl font-bold text-secondary mb-3">{title}</h3>
      <p className="text-muted-foreground mb-4 leading-relaxed">{summary}</p>
      
      <div className="flex items-center justify-between">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
        >
          <span>📄</span> View Paper
          <ExternalLink className="w-4 h-4" />
        </a>
        
        <PaperReviewer paper={{ title, summary, url }} />
      </div>
    </GlassCard>
  );
};
