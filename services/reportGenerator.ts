
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generateProgressReport = async (domId: string, fileName: string) => {
    const element = document.getElementById(domId);
    if (!element) {
        console.error('Target element not found');
        return;
    }

    try {
        // Wait for a brief moment to ensure all styles and images are rendered
        await new Promise(resolve => setTimeout(resolve, 500));

        const canvas = await html2canvas(element, {
            scale: 2, // Higher resolution
            useCORS: true,
            backgroundColor: '#f8fafc', // Matches slate-50
            logging: false,
        });

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'px',
            format: [canvas.width / 2, canvas.height / 2], // Match canvas dimensions at scale 1
        });

        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`${fileName}.pdf`);
    } catch (error) {
        console.error('PDF Generation failed:', error);
    }
};
