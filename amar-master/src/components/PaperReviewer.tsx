import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/GlassCard";
import { LoadingDots } from "@/components/LoadingDots";
import { Badge } from "@/components/ui/badge";
import { FileText, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface ReviewData {
  scores: {
    novelty: number;
    soundness: number;
    reproducibility: number;
    clarity: number;
    impact: number;
  };
  overall_score: number;
  review_summary: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string;
}

interface PaperReviewerProps {
  paper: {
    title: string;
    summary: string;
    url: string;
  };
}

export const PaperReviewer = ({ paper }: PaperReviewerProps) => {
  const [isReviewing, setIsReviewing] = useState(false);
  const [review, setReview] = useState<ReviewData | null>(null);
  const [showReview, setShowReview] = useState(false);

  const handleReviewPaper = async () => {
    setIsReviewing(true);
    
    try {
      const response = await fetch("http://localhost:3001/api/reviewer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: paper.title,
          abstract: paper.summary
        }),
      });
      
      const data = await response.json();
      
      if (data.success || data.fallback_review) {
        const reviewData = data.review || data.fallback_review;
        setReview(reviewData);
        setShowReview(true);
        toast.success("Paper review completed!");
      } else {
        throw new Error(data.error || "Failed to review paper");
      }
      
    } catch (error) {
      console.error("Review error:", error);
      toast.error("Failed to review paper. Please try again.");
    } finally {
      setIsReviewing(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return "text-green-500";
    if (score >= 6) return "text-yellow-500";
    return "text-red-500";
  };

  const getOverallScoreColor = (score: number) => {
    if (score >= 8) return "bg-green-500";
    if (score >= 6) return "bg-yellow-500";
    return "bg-red-500";
  };

  const radarData = review ? [
    { subject: 'Novelty', A: review.scores.novelty, fullMark: 10 },
    { subject: 'Soundness', A: review.scores.soundness, fullMark: 10 },
    { subject: 'Reproducibility', A: review.scores.reproducibility, fullMark: 10 },
    { subject: 'Clarity', A: review.scores.clarity, fullMark: 10 },
    { subject: 'Impact', A: review.scores.impact, fullMark: 10 },
  ] : [];

  return (
    <div className="space-y-4">
      <Button
        onClick={handleReviewPaper}
        disabled={isReviewing}
        className="gradient-primary"
        size="sm"
      >
        {isReviewing ? (
          <>
            <LoadingDots />
            <span className="ml-2">Reviewing...</span>
          </>
        ) : (
          <>
            <FileText className="w-4 h-4 mr-1" />
            Review Paper
          </>
        )}
      </Button>

      <AnimatePresence>
        {showReview && review && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-4"
          >
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold gradient-text">AI Review Analysis</h3>
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${getOverallScoreColor(review.overall_score)}`} />
                  <span className="font-semibold">
                    Overall Score: {review.overall_score}/10
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Radar Chart */}
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" className="text-xs" />
                      <PolarRadiusAxis 
                        angle={90} 
                        domain={[0, 10]} 
                        className="text-xs"
                      />
                      <Radar
                        name="Scores"
                        dataKey="A"
                        stroke="#48d1cc"
                        fill="#48d1cc"
                        fillOpacity={0.3}
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                {/* Detailed Scores */}
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(review.scores).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between p-2 bg-background/50 rounded-lg">
                        <span className="text-sm capitalize font-medium">
                          {key === 'soundness' ? 'Tech Sound' : key}
                        </span>
                        <Badge variant="outline" className={getScoreColor(value)}>
                          {value}/10
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Review Summary */}
              <div className="mt-6 space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    Review Summary
                  </h4>
                  <p className="text-sm text-muted-foreground bg-background/50 p-3 rounded-lg">
                    {review.review_summary}
                  </p>
                </div>

                {/* Strengths and Weaknesses */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {review.strengths && review.strengths.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center text-green-600">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Strengths
                      </h4>
                      <ul className="text-sm space-y-1">
                        {review.strengths.map((strength, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-green-500 mr-1">•</span>
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {review.weaknesses && review.weaknesses.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center text-red-600">
                        <XCircle className="w-4 h-4 mr-1" />
                        Areas for Improvement
                      </h4>
                      <ul className="text-sm space-y-1">
                        {review.weaknesses.map((weakness, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-red-500 mr-1">•</span>
                            {weakness}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Recommendations */}
                {review.recommendations && (
                  <div>
                    <h4 className="font-semibold mb-2">Recommendations</h4>
                    <p className="text-sm text-muted-foreground bg-background/50 p-3 rounded-lg">
                      {review.recommendations}
                    </p>
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

