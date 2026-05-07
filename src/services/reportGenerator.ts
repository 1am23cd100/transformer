import { jsPDF } from "jspdf";
import "jspdf-autotable";

export function generateProjectReport() {
  const doc = new jsPDF();
  const themeColor = [139, 92, 246]; // Purple-500 equivalent

  const title = "Intelligent Multilingual Translation Workbench";
  const vtuTitle = "Design and Implementation of an Intelligent Multilingual Translation Workbench using Transformer-level Generative AI";

  // Header
  doc.setFontSize(18);
  doc.setTextColor(themeColor[0], themeColor[1], themeColor[2]);
  doc.text(title, 20, 20);
  
  doc.setFontSize(9);
  doc.setTextColor(80, 80, 80);
  const splitVtuTitle = doc.splitTextToSize(vtuTitle, 170);
  doc.text(splitVtuTitle, 20, 28);
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 140, 20);

  doc.setDrawColor(230, 230, 230);
  doc.line(20, 35, 190, 35);

  // 1. Introduction
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text("1. Introduction", 20, 45);
  doc.setFontSize(10);
  const introText = "In our increasingly interconnected world, language remains both a bridge and a barrier. Global Translation Studio is a high-fidelity machine translation platform designed to provide a seamless experience for users navigating multilingual environments. By leveraging Generative AI, it provides context-aware translations that respect linguistic nuances.";
  const splitIntro = doc.splitTextToSize(introText, 170);
  doc.text(splitIntro, 20, 52);

  // 2. Abstract
  doc.setFontSize(14);
  doc.text("2. Abstract", 20, 75);
  doc.setFontSize(10);
  const abstractText = "Global Translation Studio is a modern web application designed to bridge the global language gap. The system integrates directly with the Gemini 3 Flash model to perform automated language detection and contextual translation. It features a neural-responsive frontend built with React and Vite.";
  const splitAbstract = doc.splitTextToSize(abstractText, 170);
  doc.text(splitAbstract, 20, 82);

  // 3. Problem Statement
  doc.setFontSize(14);
  doc.text("3. Problem Statement", 20, 105);
  doc.setFontSize(10);
  const problemPoints = [
    "• Identification Fatigue: Manual language selection is slow.",
    "• Lack of Context: Traditional tools miss idioms and tone.",
    "• Static Interfaces: Lack of fluid feedback for professional use."
  ];
  doc.text(problemPoints, 20, 112);

  // 4. Comparison Table
  doc.setFontSize(14);
  doc.text("4. Solutions Provided", 20, 140);
  (doc as any).autoTable({
    startY: 145,
    head: [['Problem', 'Solution']],
    body: [
      ['Manual Selection', 'Neural Auto-Detect identifies 100+ languages.'],
      ['Robotic Translations', 'Context-aware Gemini NLP handles idioms.'],
      ['Confusing UI', 'Obsidian-inspired Dark Studio interface.'],
      ['No Visual Feedback', 'Real-time status board and motion updates.']
    ],
    headStyles: { fillColor: themeColor },
    margin: { left: 20, right: 20 }
  });

  // New Page
  doc.addPage();
  
  // 5. Technology Stack
  doc.setFontSize(14);
  doc.text("5. Technology Stack", 20, 20);
  (doc as any).autoTable({
    startY: 25,
    head: [['Technology', 'Role', 'Details']],
    body: [
      ['React 18', 'UI Framework', 'Component-based architecture.'],
      ['Vite', 'Build Tool', 'Optimized development & production.'],
      ['Gemini 3 Flash', 'Algorithm Engine', 'Transformer-based Attention Mechanism.'],
      ['Tailwind CSS', 'Styling', 'Obsidian modern dark aesthetics.'],
      ['Framer Motion', 'Animations', 'Smooth layout transitions.']
    ],
    headStyles: { fillColor: themeColor },
    margin: { left: 20, right: 20 }
  });

  // 6. Features Delivered
  doc.setFontSize(14);
  const nextY = (doc as any).lastAutoTable.finalY + 20;
  doc.text("6. Features Delivered", 20, nextY);
  (doc as any).autoTable({
    startY: nextY + 5,
    head: [['#', 'Feature', 'Status']],
    body: [
      ['1', 'Real-time Auto-Detection', 'Delivered'],
      ['2', '100+ Language Translation', 'Delivered'],
      ['3', 'Dark Studio UI', 'Delivered'],
      ['4', 'Clipboard Export', 'Delivered'],
      ['5', 'Language Status Board', 'Delivered'],
      ['6', 'Neural Logic Engine', 'Delivered']
    ],
    headStyles: { fillColor: themeColor },
    margin: { left: 20, right: 20 }
  });

  // Footer on each page (optional but good)
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`Global Translation Studio - Page ${i} of ${pageCount}`, 105, 285, { align: 'center' });
  }

  doc.save("Global_Translation_Studio_Report.pdf");
}
