import { motion } from "framer-motion";
import { GlassCard } from "@/components/GlassCard";

interface ResearchGap {
  id: number;
  text: string;
}

interface ResearchGapsProps {
  gaps: string[];
}

export const ResearchGaps = ({ gaps }: ResearchGapsProps) => {
  if (!gaps || gaps.length === 0) return null;

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4 gradient-text">Identified Research Gaps</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {gaps.map((gap, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <GlassCard className="p-4 h-full glow-effect hover:scale-[1.02] transition-transform duration-300">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mr-3 mt-1">
                  <span className="text-primary text-sm font-bold">{index + 1}</span>
                </div>
                <p className="text-foreground">{gap}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
};