import { jsPDF } from 'jspdf';
import JSZip from 'jszip';
import { PdfBook } from '../types';

/**
 * Generates a high quality printable PDF document for a given book item.
 */
export function generatePdfBlob(book: PdfBook): Blob {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210
  const pageHeight = doc.internal.pageSize.getHeight(); // 297

  for (let pageNum = 1; pageNum <= Math.min(book.pageCount, 5); pageNum++) {
    if (pageNum > 1) {
      doc.addPage();
    }

    // Outer border
    doc.setLineWidth(1.5);
    doc.setDrawColor(40, 40, 40);
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

    // Decorative inner frame
    doc.setLineWidth(0.5);
    doc.setDrawColor(120, 120, 120);
    doc.rect(13, 13, pageWidth - 26, pageHeight - 26);

    // Header title box
    doc.setFontSize(22);
    doc.setTextColor(30, 30, 30);
    doc.text(`BOOK ${book.bookNumber}: ${book.title.toUpperCase()}`, pageWidth / 2, 28, { align: 'center' });

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Page ${pageNum} of ${book.pageCount} | Printable Worksheet Collection`, pageWidth / 2, 34, { align: 'center' });

    // Decorative divider line
    doc.setLineWidth(0.8);
    doc.setDrawColor(book.themeColor || '#2563eb');
    doc.line(25, 38, pageWidth - 25, 38);

    // Draw printable outlines depending on category/theme
    drawPrintableContent(doc, book, pageNum, pageWidth, pageHeight);

    // Footer copyright / instructions
    doc.setFontSize(9);
    doc.setTextColor(140, 140, 140);
    doc.text('© PDF Printable Collection - For Educational & Personal Use', pageWidth / 2, pageHeight - 16, { align: 'center' });
  }

  return doc.output('blob');
}

/**
 * Draws line art & coloring worksheet elements on the PDF canvas
 */
function drawPrintableContent(doc: jsPDF, book: PdfBook, pageNum: number, pageWidth: number, pageHeight: number) {
  const centerX = pageWidth / 2;
  const centerY = pageHeight / 2 - 5;

  doc.setLineWidth(1);
  doc.setDrawColor(20, 20, 20);

  if (book.category.includes('ไดโนเสาร์') || book.title.includes('ไดโนเสาร์')) {
    // Dinosaur Outline Art
    doc.ellipse(centerX, centerY, 35, 25); // Body
    doc.ellipse(centerX + 30, centerY - 25, 15, 12); // Head
    doc.ellipse(centerX + 36, centerY - 27, 3, 3); // Eye
    doc.path([
      { op: 'm', c: [centerX + 15, centerY - 10] },
      { op: 'l', c: [centerX + 25, centerY - 20] },
    ]); // Neck
    // Spikes on back
    for (let i = -20; i <= 20; i += 10) {
      doc.triangle(centerX + i, centerY - 24, centerX + i + 5, centerY - 32, centerX + i + 10, centerY - 24, 'S');
    }
    // Legs
    doc.rect(centerX - 20, centerY + 20, 10, 25);
    doc.rect(centerX + 10, centerY + 20, 10, 25);
    // Tail
    doc.triangle(centerX - 35, centerY, centerX - 60, centerY + 15, centerX - 30, centerY + 15, 'S');

  } else if (book.category.includes('สัตว์') || book.title.includes('สัตว์')) {
    // Animal Outline Art (Lion/Bear)
    doc.circle(centerX, centerY - 10, 30); // Face
    doc.circle(centerX - 30, centerY - 35, 10); // Left Ear
    doc.circle(centerX + 30, centerY - 35, 10); // Right Ear
    // Mane / Outline circles
    for (let angle = 0; angle < 360; angle += 30) {
      const rad = (angle * Math.PI) / 180;
      const mx = centerX + Math.cos(rad) * 40;
      const my = centerY - 10 + Math.sin(rad) * 40;
      doc.circle(mx, my, 8);
    }
    // Eyes & Nose
    doc.circle(centerX - 12, centerY - 15, 4);
    doc.circle(centerX + 12, centerY - 15, 4);
    doc.triangle(centerX - 6, centerY - 2, centerX + 6, centerY - 2, centerX, centerY + 6, 'S');
    // Smile
    doc.line(centerX, centerY + 6, centerX, centerY + 14);

  } else if (book.category.includes('การเรียนรู้') || book.title.includes('ก-ฮ') || book.title.includes('ตัวเลข')) {
    // Tracing Worksheets
    doc.setFontSize(48);
    doc.setTextColor(200, 200, 200); // Light gray for tracing
    const letter = String.fromCharCode(64 + pageNum); // A, B, C, D
    doc.text(`TRACE: ${letter} ${letter.toLowerCase()}`, centerX, centerY - 20, { align: 'center' });

    // Tracing lines
    doc.setLineDashPattern([2, 2], 0);
    doc.setLineWidth(0.8);
    for (let y = centerY + 10; y <= centerY + 70; y += 15) {
      doc.line(30, y, pageWidth - 30, y);
    }
    doc.setLineDashPattern([], 0); // Reset

  } else {
    // Generic Coloring / Shape Worksheet
    doc.circle(centerX - 30, centerY, 20);
    doc.rect(centerX, centerY - 20, 40, 40);
    doc.triangle(centerX - 30, centerY + 40, centerX + 30, centerY + 40, centerX, centerY + 80, 'S');
    doc.setFontSize(16);
    doc.setTextColor(80, 80, 80);
    doc.text(`Worksheet Activity #${pageNum}`, centerX, centerY - 50, { align: 'center' });
  }

  // Name and Date Header line for children to write on
  doc.setFontSize(11);
  doc.setTextColor(60, 60, 60);
  doc.text('ชื่อ - นามสกุล: ___________________________  ชั้น: _______  วันที่: ___________', 20, 48);
}

/**
 * Downloads a single book PDF immediately
 */
export function downloadSinglePdf(book: PdfBook) {
  const blob = generatePdfBlob(book);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `เล่ม_${book.bookNumber}_${book.title.replace(/\s+/g, '_')}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Compresses all books into a single ZIP file and downloads it.
 * Reports progress percentage.
 */
export async function downloadAllAsZip(
  books: PdfBook[],
  zipFilename: string = 'โปร2_ครบ50เล่ม_ไฟล์PDF.zip',
  onProgress?: (percent: number, currentFileName: string) => void
) {
  const zip = new JSZip();
  const folder = zip.folder('PDF_Book_Collection');

  const total = books.length;
  for (let i = 0; i < total; i++) {
    const book = books[i];
    const fileName = `เล่ม_${String(book.bookNumber).padStart(2, '0')}_${book.title.replace(/\s+/g, '_')}.pdf`;
    
    // Notify progress
    const percent = Math.round(((i + 1) / total) * 80);
    if (onProgress) {
      onProgress(percent, fileName);
    }

    const pdfBlob = generatePdfBlob(book);
    const arrayBuffer = await pdfBlob.arrayBuffer();
    folder?.file(fileName, arrayBuffer);
  }

  if (onProgress) {
    onProgress(90, 'กำลังบีบอัดไฟล์ ZIP...');
  }

  const content = await zip.generateAsync({ type: 'blob' }, (metadata) => {
    if (onProgress) {
      const zipPercent = 80 + Math.round((metadata.percent / 100) * 20);
      onProgress(zipPercent, 'กำลังดาวน์โหลดไฟล์ ZIP...');
    }
  });

  // Trigger download
  const url = URL.createObjectURL(content);
  const a = document.createElement('a');
  a.href = url;
  a.download = zipFilename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  if (onProgress) {
    onProgress(100, 'ดาวน์โหลดสำเร็จ!');
  }
}
