import React from 'react';
import { PdfBook } from '../types';

interface BookThumbnailProps {
  book: PdfBook;
  className?: string;
}

export const BookThumbnail: React.FC<BookThumbnailProps> = ({ book, className = '' }) => {
  const category = book.category;
  const title = book.title;

  return (
    <div className={`relative bg-gradient-to-b from-slate-50/80 to-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between p-2.5 select-none aspect-[4/5] w-full group-hover:border-rose-300 transition-colors ${className}`}>
      {/* Printable Sheet Header Line */}
      <div className="w-full flex justify-between items-center text-[10px] text-slate-400 font-mono border-b border-slate-100 pb-1 mb-1">
        <span className="font-extrabold text-rose-500">BOOK #{book.bookNumber}</span>
        <span className="text-slate-400 font-semibold">{book.pageCount} PAGES</span>
      </div>

      {/* Line Art Vector Artwork or Custom Cover Image */}
      <div className="flex-1 flex items-center justify-center p-0.5 overflow-hidden w-full h-full">
        {book.thumbnailUrl ? (
          <img
            src={book.thumbnailUrl}
            alt={title}
            className="w-full h-full object-contain rounded-xl"
          />
        ) : category.includes('ไดโนเสาร์') || title.includes('ไดโนเสาร์') ? (
          // Dinosaur Line Art SVG
          <svg viewBox="0 0 100 100" className="w-full h-full max-h-52 text-slate-800 stroke-current fill-none stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
            {/* Dinosaur Body */}
            <path d="M 30,65 C 20,65 15,50 25,40 C 35,30 45,35 55,45 C 65,35 80,30 85,45 C 88,55 75,70 60,70 Z" />
            {/* Neck & Head */}
            <path d="M 30,45 C 25,30 30,15 45,15 C 55,15 58,25 50,30 C 45,33 40,38 35,45" />
            {/* Eye */}
            <circle cx="46" cy="22" r="2" className="fill-slate-800" />
            {/* Dinosaur Spikes */}
            <path d="M 35,40 L 38,34 L 42,42 M 46,42 L 50,35 L 54,44 M 58,45 L 62,38 L 66,47" />
            {/* Legs */}
            <path d="M 35,65 L 35,82 M 45,65 L 45,82 M 55,68 L 55,82 M 65,68 L 65,82" />
            {/* Tail */}
            <path d="M 20,60 C 10,55 5,65 2,75" />
            {/* Ground plants */}
            <path d="M 75,82 Q 78,70 82,82 M 82,82 Q 86,68 90,82" strokeWidth="1.5" />
          </svg>
        ) : category.includes('สัตว์') || title.includes('สัตว์') || title.includes('เสือ') || title.includes('สิงโต') ? (
          // Lion / Safari Animal SVG
          <svg viewBox="0 0 100 100" className="w-full h-full max-h-52 text-slate-800 stroke-current fill-none stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
            {/* Mane */}
            <circle cx="50" cy="45" r="32" strokeDasharray="6,4" strokeWidth="2" />
            {/* Face */}
            <circle cx="50" cy="45" r="22" />
            {/* Ears */}
            <circle cx="34" cy="28" r="6" />
            <circle cx="66" cy="28" r="6" />
            {/* Eyes */}
            <circle cx="42" cy="40" r="2.5" className="fill-slate-800" />
            <circle cx="58" cy="40" r="2.5" className="fill-slate-800" />
            {/* Nose & Mouth */}
            <path d="M 46,48 L 54,48 L 50,54 Z" className="fill-slate-800" />
            <path d="M 50,54 L 50,60 M 50,60 Q 43,65 38,60 M 50,60 Q 57,65 62,60" />
            {/* Paws */}
            <path d="M 35,70 C 35,85 45,85 45,70 M 55,70 C 55,85 65,85 65,70" />
          </svg>
        ) : category.includes('การเรียนรู้') || title.includes('ก-ฮ') || title.includes('ABC') ? (
          // Tracing Worksheet SVG
          <div className="w-full flex flex-col items-center justify-center font-mono py-4">
            <span className="text-5xl font-black text-teal-600/80 tracking-widest border-2 border-dashed border-teal-300 px-4 py-2 rounded-2xl bg-teal-50/50">
              ก-ฮ
            </span>
            <div className="w-full border-b-2 border-dashed border-slate-200 mt-4" />
            <span className="text-xs font-bold text-slate-400 mt-2">แบบฝึกหัดคัดลายมือ</span>
          </div>
        ) : category.includes('ยานพาหนะ') || title.includes('รถ') ? (
          // Vehicle SVG
          <svg viewBox="0 0 100 100" className="w-full h-full max-h-52 text-slate-800 stroke-current fill-none stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
            <rect x="15" y="40" width="70" height="25" rx="5" />
            <path d="M 30,40 L 40,20 L 70,20 L 75,40" />
            <circle cx="32" cy="65" r="10" />
            <circle cx="32" cy="65" r="4" className="fill-slate-800" />
            <circle cx="68" cy="65" r="10" />
            <circle cx="68" cy="65" r="4" className="fill-slate-800" />
          </svg>
        ) : (
          // Princess / Fantasy / General SVG
          <svg viewBox="0 0 100 100" className="w-full h-full max-h-52 text-slate-800 stroke-current fill-none stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 30,75 L 50,25 L 70,75 Z" />
            <path d="M 40,50 L 60,50" />
            <polygon points="50,15 55,25 65,25 57,32 60,42 50,36 40,42 43,32 35,25 45,25" strokeWidth="1.5" />
            <circle cx="20" cy="30" r="5" strokeDasharray="2,2" />
            <circle cx="80" cy="30" r="5" strokeDasharray="2,2" />
          </svg>
        )}
      </div>
    </div>
  );
};

