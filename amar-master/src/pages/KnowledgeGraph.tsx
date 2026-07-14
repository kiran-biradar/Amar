import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import * as d3 from "d3";
import { forceSimulation, forceLink, forceManyBody, forceCenter } from "d3-force";

interface Paper {
  title: string;
  summary: string;
  url: string;
}

interface Node {
  id: string;
  label: string;
  summary: string;
}

interface Link {
  source: string;
  target: string;
}

const KnowledgeGraph = () => {
  const location = useLocation();
  const papers = location.state?.papers as Paper[] || [];
  const svgRef = useRef<SVGSVGElement>(null);
  const [graphData, setGraphData] = useState<{ nodes: Node[]; links: Link[] }>({ nodes: [], links: [] });

  useEffect(() => {
    if (papers.length > 0) {
      // Convert papers to graph nodes
      const nodes: Node[] = papers.map((paper, index) => ({
        id: `paper-${index}`,
        label: paper.title.length > 30 ? `${paper.title.substring(0, 30)}...` : paper.title,
        summary: paper.summary
      }));

      // Create links between papers (simplified for demo)
      const links: Link[] = [];
      for (let i = 0; i < nodes.length - 1; i++) {
        links.push({
          source: nodes[i].id,
          target: nodes[i + 1].id
        });
      }

      setGraphData({ nodes, links });
    }
  }, [papers]);

  useEffect(() => {
    if (!svgRef.current || graphData.nodes.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    // Create simulation
    const simulation = forceSimulation(graphData.nodes as any)
      .force("link", forceLink(graphData.links).id((d: any) => d.id).distance(100))
      .force("charge", forceManyBody().strength(-300))
      .force("center", forceCenter(width / 2, height / 2));

    // Create links
    const link = svg.append("g")
      .selectAll("line")
      .data(graphData.links)
      .enter()
      .append("line")
      .attr("stroke", "#48D1CC")
      .attr("stroke-width", 2)
      .attr("class", "glow-effect");

    // Create nodes
    const node = svg.append("g")
      .selectAll("circle")
      .data(graphData.nodes)
      .enter()
      .append("circle")
      .attr("r", 20)
      .attr("fill", "#48D1CC")
      .attr("class", "glow-effect")
      .call(d3.drag()
        .on("start", (event, d: any) => {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on("drag", (event, d: any) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on("end", (event, d: any) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        })
      );

    // Add labels
    const label = svg.append("g")
      .selectAll("text")
      .data(graphData.nodes)
      .enter()
      .append("text")
      .text(d => (d as any).label)
      .attr("font-size", 12)
      .attr("dx", 25)
      .attr("dy", 4)
      .attr("fill", "white");

    // Update positions on each tick
    simulation.on("tick", () => {
      link
        .attr("x1", d => (d as any).source.x)
        .attr("y1", d => (d as any).source.y)
        .attr("x2", d => (d as any).target.x)
        .attr("y2", d => (d as any).target.y);

      node
        .attr("cx", d => (d as any).x)
        .attr("cy", d => (d as any).y);

      label
        .attr("x", d => (d as any).x)
        .attr("y", d => (d as any).y);
    });

    return () => {
      simulation.stop();
    };
  }, [graphData]);

  const handleAutoLayout = () => {
    // This would trigger a re-layout of the graph
    // For now, we'll just re-render
    setGraphData({...graphData});
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-background via-background to-secondary/10">
      <div className="max-w-6xl mx-auto animate-fade-in">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 gradient-text">Knowledge Graph</h1>
          <p className="text-muted-foreground text-lg">
            Visualizing connections between research papers
          </p>
        </div>

        <GlassCard className="p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-secondary">Paper Relationships</h2>
            <Button 
              onClick={handleAutoLayout}
              variant="outline"
              className="border-primary/30 hover:bg-primary/10"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Auto-layout
            </Button>
          </div>
          
          <div className="h-[500px] w-full border border-primary/20 rounded-lg">
            <svg ref={svgRef} width="100%" height="100%" />
          </div>
        </GlassCard>

        {/* Paper details */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {papers.map((paper, index) => (
            <GlassCard key={index} className="p-4 hover:scale-[1.02] transition-transform duration-300">
              <h3 className="text-lg font-bold text-secondary mb-2">{paper.title}</h3>
              <p className="text-muted-foreground text-sm line-clamp-3">{paper.summary}</p>
              <a 
                href={paper.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 text-sm mt-2 inline-block"
              >
                View Paper →
              </a>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeGraph;