import React from 'react';
import { PdfBook } from '../types';
import { BookThumbnail } from './BookThumbnail';
import { downloadSinglePdf } from '../utils/pdfGenerator';
import { Download, Sparkles } from 'lucide-react';

interface BookGridProps {
  books: PdfBook[];
  onSelectPreview?: (book: PdfBook) => void;
}

export const BookGrid: React.FC<BookGridProps> = ({ books }) => {
  return (
    <div className="space-y-6">
      {/* Divider with text matching prompt image */}
      <div className="relative flex py-4 items-center">
        <div className="flex-grow border-t border-rose-200/60" />
        <span className="shrink-0 px-5 text-xs sm:text-sm font-extrabold text-slate-700 bg-white/90 backdrop-blur-md rounded-full border border-rose-200/80 py-1.5 shadow-xs flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-rose-500" />
          <span>หรือเลือกดาวน์โหลดแยกทีละเล่ม</span>
        </span>
        <div className="flex-grow border-t border-rose-200/60" />
      </div>

      {/* Grid of Books */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-3xl border border-slate-200/80 p-4 shadow-sm hover:shadow-xl hover:shadow-rose-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
          >
            {/* Thumbnail preview */}
            <BookThumbnail book={book} />

            {/* Title & Stats */}
            <div className="mt-3.5 mb-2 px-1">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5 font-medium">
                <span className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-600 font-bold border border-rose-100">
                  {book.category}
                </span>
                <span className="text-slate-500">{book.pageCount} หน้า • {book.fileSizeMb} MB</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 line-clamp-1 group-hover:text-rose-600 transition">
                เล่ม {book.bookNumber} · {book.title}
              </h3>
            </div>

            {/* Card Action: Download PDF Only */}
            <div className="mt-1">
              <button
                onClick={() => downloadSinglePdf(book)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-sm shadow-md shadow-rose-500/20 transition active:scale-[0.97] cursor-pointer"
                title="ดาวน์โหลดไฟล์ PDF เล่มนี้ทันที"
              >
                <Download className="w-4 h-4" />
                <span>โหลด PDF</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


