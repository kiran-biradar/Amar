// src/components/SessionMemory.tsx
import { useState, useEffect } from "react";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { History, Trash2, Download } from "lucide-react";

interface ResearchSession {
  id: string;
  topic: string;
  timestamp: string;
  papersCount: number;
  status: "completed" | "in-progress" | "failed";
}

export const SessionMemory = () => {
  const [sessions, setSessions] = useState<ResearchSession[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Load sessions from localStorage or a database
    const savedSessions = localStorage.getItem("amar-sessions");
    if (savedSessions) {
      setSessions(JSON.parse(savedSessions));
    } else {
      // Mock data for demonstration
      setSessions([
        {
          id: "1",
          topic: "Federated Learning in Healthcare",
          timestamp: "2025-10-18T14:30:00Z",
          papersCount: 5,
          status: "completed"
        },
        {
          id: "2",
          topic: "Transformers for Code Generation",
          timestamp: "2025-10-17T09:15:00Z",
          papersCount: 3,
          status: "completed"
        },
        {
          id: "3",
          topic: "Reinforcement Learning in Robotics",
          timestamp: "2025-10-16T16:45:00Z",
          papersCount: 4,
          status: "failed"
        }
      ]);
    }
  }, []);

  const deleteSession = (id: string) => {
    const updatedSessions = sessions.filter(session => session.id !== id);
    setSessions(updatedSessions);
    localStorage.setItem("amar-sessions", JSON.stringify(updatedSessions));
  };

  const exportSession = (id: string) => {
    // In a real implementation, this would export the full session data
    alert(`Exporting session ${id}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-500";
      case "in-progress": return "bg-yellow-500";
      case "failed": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-full w-12 h-12 p-0 gradient-primary"
      >
        <History className="w-5 h-5" />
      </Button>

      {isOpen && (
        <div className="absolute bottom-16 left-0 w-80">
          <GlassCard className="p-4 max-h-96 overflow-y-auto">
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <History className="w-5 h-5 mr-2" />
              Session Memory
            </h3>
            
            {sessions.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No saved sessions yet
              </p>
            ) : (
              <div className="space-y-3">
                {sessions.map((session) => (
                  <div 
                    key={session.id} 
                    className="p-3 rounded-lg bg-background/50 hover:bg-background/70 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{session.topic}</h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {format(new Date(session.timestamp), "MMM d, yyyy 'at' h:mm a")}
                        </p>
                        <div className="flex items-center mt-1">
                          <div className={`w-2 h-2 rounded-full mr-2 ${getStatusColor(session.status)}`} />
                          <span className="text-xs capitalize">{session.status}</span>
                          <span className="text-xs text-muted-foreground ml-2">
                            {session.papersCount} papers
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-1 ml-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0"
                          onClick={() => exportSession(session.id)}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0 text-red-500 hover:text-red-500 hover:bg-red-500/20"
                          onClick={() => deleteSession(session.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </div>
      )}
    </div>
  );
};