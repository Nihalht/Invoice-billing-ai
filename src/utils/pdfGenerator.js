import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export const generateInvoicePDF = async (invoiceData) => {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([600, 800]);
    const { width, height } = page.getSize();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    // Header
    page.drawText('INVOICE', {
        x: 50,
        y: height - 50,
        size: 24,
        font: boldFont,
        color: rgb(0.38, 0.4, 0.95), // #6366f1
    });

    page.drawText(`Invoice ID: ${invoiceData.id}`, { x: 50, y: height - 80, size: 12, font });
    page.drawText(`Date: ${invoiceData.date || new Date().toLocaleDateString()}`, { x: 50, y: height - 95, size: 12, font });

    // Client Info
    page.drawText('BILL TO:', { x: 50, y: height - 140, size: 10, font: boldFont, color: rgb(0.5, 0.5, 0.5) });
    page.drawText(invoiceData.client, { x: 50, y: height - 155, size: 14, font: boldFont });

    // Table Header
    const tableTop = height - 220;
    page.drawRectangle({
        x: 50,
        y: tableTop - 5,
        width: 500,
        height: 25,
        color: rgb(0.95, 0.95, 0.95),
    });

    page.drawText('Description', { x: 60, y: tableTop, size: 10, font: boldFont });
    page.drawText('Qty', { x: 350, y: tableTop, size: 10, font: boldFont });
    page.drawText('Price', { x: 420, y: tableTop, size: 10, font: boldFont });
    page.drawText('Total', { x: 500, y: tableTop, size: 10, font: boldFont });

    // Items
    let currentY = tableTop - 30;
    invoiceData.items.forEach((item) => {
        page.drawText(item.description, { x: 60, y: currentY, size: 10, font });
        page.drawText(item.quantity.toString(), { x: 350, y: currentY, size: 10, font });
        page.drawText(`$${item.price.toFixed(2)}`, { x: 420, y: currentY, size: 10, font });
        page.drawText(`$${(item.quantity * item.price).toFixed(2)}`, { x: 500, y: currentY, size: 10, font });
        currentY -= 20;
    });

    // Footer
    const total = invoiceData.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
    page.drawLine({
        start: { x: 50, y: currentY - 10 },
        end: { x: 550, y: currentY - 10 },
        thickness: 1,
        color: rgb(0.8, 0.8, 0.8),
    });

    page.drawText('Total Amount:', { x: 400, y: currentY - 30, size: 12, font: boldFont });
    page.drawText(`$${total.toFixed(2)}`, { x: 500, y: currentY - 30, size: 14, font: boldFont, color: rgb(0.38, 0.4, 0.95) });

    page.drawText('Thank you for your business!', { x: 200, y: 50, size: 10, font, color: rgb(0.5, 0.5, 0.5) });

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Invoice_${invoiceData.id}.pdf`;
    link.click();
};

export const generateReportPDF = async (reportData) => {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([600, 800]);
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    page.drawText('Business Performance Report', { x: 50, y: 750, size: 20, font: boldFont });
    page.drawText(`Generated on: ${new Date().toLocaleString()}`, { x: 50, y: 730, size: 10, font });

    let currentY = 680;
    reportData.sections.forEach(section => {
        page.drawText(section.title, { x: 50, y: currentY, size: 14, font: boldFont });
        currentY -= 20;
        page.drawText(section.content, { x: 50, y: currentY, size: 10, font, maxWidth: 500 });
        currentY -= 40;
    });

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Report_${Date.now()}.pdf`;
    link.click();
};
