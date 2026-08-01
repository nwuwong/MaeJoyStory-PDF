import React, { useState } from 'react';
import { PdfBook } from '../types';
import { downloadSinglePdf } from '../utils/pdfGenerator';
import { X, Download, FileText, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

interface PdfPreviewModalProps {
  book: PdfBook | null;
  onClose: () => void;
}

export const PdfPreviewModal: React.FC<PdfPreviewModalProps> = ({ book, onClose }) => {
  const [currentPage, setCurrentPage] = useState(1);

  if (!book) return null;

  const handleDownload = () => {
    downloadSinglePdf(book);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col border border-slate-200">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-300 font-bold text-base">
              #{book.bookNumber}
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-amber-300">
                เล่ม {book.bookNumber} · {book.title}
              </h2>
              <p className="text-xs text-slate-300 flex items-center gap-2">
                <span>{book.category}</span>
                <span>•</span>
                <span>{book.pageCount} หน้า</span>
                <span>•</span>
                <span>{book.fileSizeMb} MB</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition"
            title="ปิดหน้าต่าง"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body: Interactive PDF Page Preview */}
        <div className="p-6 overflow-y-auto flex-1 bg-slate-50 flex flex-col items-center">
          
          {/* Page Sheet Container */}
          <div className="w-full max-w-md bg-white border-2 border-slate-300 rounded-xl shadow-md p-6 relative aspect-[1/1.4] flex flex-col justify-between">
            
            {/* Sheet Top Info */}
            <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-100 pb-2">
              <span className="font-bold text-slate-700">เล่ม {book.bookNumber}: {book.title}</span>
              <span>หน้า {currentPage} จาก {book.pageCount}</span>
            </div>

            {/* Simulated Page Content Preview */}
            <div className="flex-1 flex flex-col items-center justify-center my-4 text-center">
              <div className="w-20 h-20 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center mb-3 text-slate-400">
                <FileText className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-base font-bold text-slate-800">
                {book.title} (ตัวอย่างหน้า {currentPage})
              </h3>
              <p className="text-xs text-slate-500 max-w-xs mt-1">
                {book.description || 'ไฟล์ PDF คุณภาพสูง พร้อมพิมพ์ผ่านคอมพิวเตอร์หรือเครื่องปริ้นท์ได้ทันที'}
              </p>

              <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>พร้อมดาวน์โหลดเป็น PDF (คมชัด 300 DPI)</span>
              </div>
            </div>

            {/* Sheet Footer */}
            <div className="border-t border-slate-100 pt-2 text-center text-[11px] text-slate-400">
              © ใบงานภาพระบายสีเพื่อการเรียนรู้เด็ก - สามารถสั่งพิมพ์ซ้ำได้ไม่จำกัด
            </div>
          </div>

          {/* Page Pagination Controls */}
          <div className="flex items-center gap-4 mt-4 text-sm font-semibold text-slate-700">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span>
              หน้า {currentPage} / {Math.min(book.pageCount, 5)} (ตัวอย่าง)
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(Math.min(book.pageCount, 5), p + 1))}
              disabled={currentPage === Math.min(book.pageCount, 5)}
              className="p-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            ไฟล์ PDF ขนาด {book.fileSizeMb} MB · พิมพ์ได้ทันที
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold text-sm transition"
            >
              ปิด
            </button>
            <button
              onClick={handleDownload}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>ดาวน์โหลดเล่มนี้ (PDF)</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
