import { jsPDF } from "jspdf";
import { Button } from "@/components/ui/button";
import { Download, FileText, FileCode } from "lucide-react";
import { motion } from "framer-motion";

interface ExportData {
  topic: string;
  papers: { title: string; summary: string; url: string }[];
  draft: { abstract: string; methodology: string; results: string };
  gaps: string[];
}

interface ExportButtonsProps {
  data: ExportData;
}

export const ExportButtons = ({ data }: ExportButtonsProps) => {
  const exportToPDF = () => {
    const doc = new jsPDF();
    
    // Title
    doc.setFontSize(22);
    doc.setTextColor(0, 45, 114); // Royal blue
    doc.text("AMAR Research Report", 105, 20, { align: "center" });
    
    // Topic
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text(`Topic: ${data.topic}`, 20, 35);
    
    // Research Gaps
    if (data.gaps && data.gaps.length > 0) {
      doc.setFontSize(18);
      doc.setTextColor(0, 45, 114);
      doc.text("Research Gaps", 20, 50);
      
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      data.gaps.forEach((gap, index) => {
        const y = 60 + index * 10;
        if (y < 280) { // Prevent overflow
          doc.text(`${index + 1}. ${gap}`, 20, y);
        }
      });
    }
    
    // Papers
    let yPos = 80 + (data.gaps?.length || 0) * 10;
    doc.setFontSize(18);
    doc.setTextColor(0, 45, 114);
    doc.text("Research Papers", 20, yPos);
    
    yPos += 10;
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    
    data.papers.forEach((paper, index) => {
      if (yPos > 280) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.setFontSize(14);
      doc.setTextColor(0, 45, 114);
      doc.text(`${index + 1}. ${paper.title}`, 20, yPos);
      
      yPos += 7;
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      const summaryLines = doc.splitTextToSize(paper.summary, 170);
      doc.text(summaryLines, 20, yPos);
      
      yPos += summaryLines.length * 7 + 5;
    });
    
    // Draft Sections
    if (yPos > 280) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFontSize(18);
    doc.setTextColor(0, 45, 114);
    doc.text("Research Draft", 20, yPos);
    
    yPos += 10;
    
    // Abstract
    if (data.draft.abstract) {
      if (yPos > 280) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.setFontSize(16);
      doc.setTextColor(0, 45, 114);
      doc.text("Abstract", 20, yPos);
      
      yPos += 7;
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      const abstractLines = doc.splitTextToSize(data.draft.abstract, 170);
      doc.text(abstractLines, 20, yPos);
      
      yPos += abstractLines.length * 7 + 5;
    }
    
    // Methodology
    if (data.draft.methodology) {
      if (yPos > 280) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.setFontSize(16);
      doc.setTextColor(0, 45, 114);
      doc.text("Methodology", 20, yPos);
      
      yPos += 7;
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      const methodologyLines = doc.splitTextToSize(data.draft.methodology, 170);
      doc.text(methodologyLines, 20, yPos);
      
      yPos += methodologyLines.length * 7 + 5;
    }
    
    // Results
    if (data.draft.results) {
      if (yPos > 280) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.setFontSize(16);
      doc.setTextColor(0, 45, 114);
      doc.text("Results", 20, yPos);
      
      yPos += 7;
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      const resultsLines = doc.splitTextToSize(data.draft.results, 170);
      doc.text(resultsLines, 20, yPos);
    }
    
    // Save the PDF
    doc.save(`AMAR_Report_${data.topic.replace(/\s+/g, "_")}.pdf`);
  };

  const exportToMarkdown = () => {
    let markdown = `# AMAR Research Report\n\n`;
    markdown += `**Topic:** ${data.topic}\n\n`;
    
    // Research Gaps
    if (data.gaps && data.gaps.length > 0) {
      markdown += `## Research Gaps\n\n`;
      data.gaps.forEach((gap, index) => {
        markdown += `${index + 1}. ${gap}\n`;
      });
      markdown += `\n`;
    }
    
    // Papers
    markdown += `## Research Papers\n\n`;
    data.papers.forEach((paper, index) => {
      markdown += `### ${index + 1}. ${paper.title}\n\n`;
      markdown += `${paper.summary}\n\n`;
      markdown += `[View Paper](${paper.url})\n\n`;
    });
    
    // Draft Sections
    markdown += `## Research Draft\n\n`;
    
    if (data.draft.abstract) {
      markdown += `### Abstract\n\n`;
      markdown += `${data.draft.abstract}\n\n`;
    }
    
    if (data.draft.methodology) {
      markdown += `### Methodology\n\n`;
      markdown += `${data.draft.methodology}\n\n`;
    }
    
    if (data.draft.results) {
      markdown += `### Results\n\n`;
      markdown += `${data.draft.results}\n\n`;
    }
    
    // Create a blob and download
    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `AMAR_Report_${data.topic.replace(/\s+/g, "_")}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div 
      className="fixed bottom-6 right-6 flex flex-col gap-3"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <Button
        onClick={exportToPDF}
        className="h-12 px-4 gradient-primary hover:opacity-90 transition-opacity glow-effect flex items-center"
      >
        <Download className="w-4 h-4 mr-2" />
        <FileText className="w-4 h-4 mr-1" />
        PDF
      </Button>
      <Button
        onClick={exportToMarkdown}
        variant="outline"
        className="h-12 px-4 border-primary/30 hover:bg-primary/10 flex items-center"
      >
        <Download className="w-4 h-4 mr-2" />
        <FileCode className="w-4 h-4 mr-1" />
        MD
      </Button>
    </motion.div>
  );
};