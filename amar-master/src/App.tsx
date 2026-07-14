import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ResearchInput from "./pages/ResearchInput";
import ResearchResults from "./pages/ResearchResults";
import DraftGeneration from "./pages/DraftGeneration";
import KnowledgeGraph from "./pages/KnowledgeGraph";
import ResearchLab from "./pages/ResearchLab";
import ResearchResultsLab from "./pages/ResearchResultsLab";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ResearchLab />} />
          <Route path="/research-lab" element={<ResearchLab />} />
          <Route path="/research-results" element={<ResearchResults />} />
          <Route path="/research-results-lab" element={<ResearchResultsLab />} />
          <Route path="/draft-generation" element={<DraftGeneration />} />
          <Route path="/knowledge-graph" element={<KnowledgeGraph />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;