// PDF Generation Utility for Presentation

export const generatePresentationPDF = () => {
  // Trigger browser print dialog which will convert to PDF
  // This is a simple approach that works well for presentations
  window.print();
};

// Alternative: Create a downloadable PDF using html2pdf or jsPDF
// For now, using the print dialog is the most reliable cross-browser solution
// Users can save as PDF through their browser's print dialog
