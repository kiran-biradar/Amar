// src/components/AgentConsole.tsx
import { useState, useEffect } from "react";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LogEntry {
  agent: string;
  status: string;
  message: string;
  timestamp: string;
}

interface AgentConsoleProps {
  sessionId: string;
  isOpen: boolean;
  onToggle: () => void;
}

export const AgentConsole = ({ sessionId, isOpen, onToggle }: AgentConsoleProps) => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isExpanded, setIsExpanded] = useState(true);

  // In a real implementation, this would connect to a WebSocket
  // For now, we'll simulate log updates
  useEffect(() => {
    if (!isOpen) return;
    
    const interval = setInterval(() => {
      // Simulate receiving log updates
      const agents = ['searcher', 'summarizer', 'critic', 'developer', 'experimenter', 'verifier', 'writer'];
      const statuses = ['running', 'completed', 'error'];
      const messages = [
        'Initializing...',
        'Processing data...',
        'Analyzing results...',
        'Generating output...',
        'Verification complete',
        'Experiment running...'
      ];
      
      const randomAgent = agents[Math.floor(Math.random() * agents.length)];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
      const randomMessage = messages[Math.floor(Math.random() * messages.length)];
      
      const newLog: LogEntry = {
        agent: randomAgent,
        status: randomStatus,
        message: randomMessage,
        timestamp: new Date().toISOString()
      };
      
      setLogs(prev => [newLog, ...prev.slice(0, 49)]); // Keep only last 50 logs
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isOpen]);

  const getAgentIcon = (agent: string) => {
    const icons: Record<string, string> = {
      searcher: '🔍',
      summarizer: '📝',
      critic: '🤔',
      developer: '🧑‍💻',
      experimenter: '🧪',
      verifier: '🔍',
      writer: '✍️'
    };
    return icons[agent] || '🤖';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'text-yellow-500';
      case 'completed': return 'text-green-500';
      case 'error': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={onToggle}
        className="rounded-full w-12 h-12 p-0 gradient-primary mb-2"
      >
        <Terminal className="w-5 h-5" />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="w-96"
          >
            <GlassCard className="p-0">
              <div className="flex justify-between items-center p-4 border-b border-primary/20">
                <h3 className="text-lg font-bold flex items-center">
                  <Terminal className="w-5 h-5 mr-2" />
                  Agent Console
                </h3>
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={() => setIsExpanded(!isExpanded)}
                  >
                    {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
              
              {isExpanded && (
                <div className="max-h-80 overflow-y-auto">
                  {logs.length === 0 ? (
                    <div className="p-4 text-center text-muted-foreground">
                      Waiting for agent activity...
                    </div>
                  ) : (
                    <div className="p-2 space-y-2">
                      {logs.map((log, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="p-2 rounded text-sm font-mono bg-black/20"
                        >
                          <div className="flex justify-between">
                            <span className="flex items-center">
                              <span className="mr-2">{getAgentIcon(log.agent)}</span>
                              <span className="font-medium capitalize">{log.agent}</span>
                            </span>
                            <span className={getStatusColor(log.status)}>
                              {log.status}
                            </span>
                          </div>
                          <div className="mt-1 text-muted-foreground">
                            {log.message}
                          </div>
                          <div className="text-xs text-muted-foreground/50 mt-1">
                            {new Date(log.timestamp).toLocaleTimeString()}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};