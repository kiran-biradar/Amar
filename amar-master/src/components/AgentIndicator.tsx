import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface AgentIndicatorProps {
  agents: { name: string; active: boolean }[];
  currentStep?: number;
}

export const AgentIndicator = ({ agents, currentStep }: AgentIndicatorProps) => {
  return (
    <div className="flex items-center justify-center gap-2 mb-6 flex-wrap">
      {agents.map((agent, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="flex items-center"
        >
          <motion.div 
            className={`flex items-center gap-2 px-3 py-1 rounded-lg transition-all duration-300 ${
              agent.active 
                ? "bg-primary/20 text-primary glow-effect" 
                : "bg-muted/20 text-muted-foreground"
            }`}
            animate={agent.active ? { 
              boxShadow: [
                "0 0 5px rgba(72, 209, 204, 0.5)",
                "0 0 20px rgba(72, 209, 204, 0.8)",
                "0 0 5px rgba(72, 209, 204, 0.5)"
              ]
            } : {}}
            transition={{ duration: 2, repeat: agent.active ? Infinity : 0 }}
          >
            <motion.div 
              className={`w-2 h-2 rounded-full ${
                agent.active ? "bg-primary" : "bg-muted"
              }`}
              animate={agent.active ? { 
                scale: [1, 1.5, 1],
                opacity: [1, 0.7, 1]
              } : {}}
              transition={{ duration: 1.5, repeat: agent.active ? Infinity : 0 }}
            />
            <span className="text-sm font-medium">{agent.name}</span>
          </motion.div>
          {index < agents.length - 1 && (
            <motion.div 
              className={`w-4 h-0.5 transition-colors duration-300 ${
                agent.active ? "bg-primary" : "bg-muted"
              }`}
              initial={{ width: 0 }}
              animate={{ width: "1rem" }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
};