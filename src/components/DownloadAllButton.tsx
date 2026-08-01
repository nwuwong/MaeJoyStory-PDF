import React, { useState } from 'react';
import { PdfBook, PackageConfig } from '../types';
import { downloadAllAsZip } from '../utils/pdfGenerator';
import { Download, CheckCircle2, Loader2, FileArchive, Sparkles } from 'lucide-react';

interface DownloadAllButtonProps {
  books: PdfBook[];
  config: PackageConfig;
}

export const DownloadAllButton: React.FC<DownloadAllButtonProps> = ({ books, config }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  const handleDownloadAll = async () => {
    if (isDownloading) return;
    
    setIsDownloading(true);
    setProgress(0);
    setIsCompleted(false);
    setStatusText('กำลังเตรียมไฟล์ PDF ทั้งหมด...');

    try {
      await downloadAllAsZip(books, config.zipFilename, (percent, text) => {
        setProgress(percent);
        setStatusText(text);
      });
      setIsCompleted(true);
    } catch (err) {
      console.error('Download error:', err);
      setStatusText('เกิดข้อผิดพลาดในการสร้างไฟล์ ZIP กรุณาลองใหม่อีกครั้ง');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="w-full">
      <button
        onClick={handleDownloadAll}
        disabled={isDownloading}
        id="download-all-main-btn"
        className={`w-full py-5 sm:py-6 px-6 rounded-3xl text-white font-extrabold shadow-xl transition-all duration-300 transform active:scale-[0.99] cursor-pointer flex flex-col items-center justify-center text-center relative overflow-hidden group ${
          isDownloading
            ? 'bg-rose-700 cursor-wait'
            : isCompleted
            ? 'bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-600 shadow-teal-500/25'
            : 'bg-gradient-to-r from-rose-500 via-pink-500 to-teal-500 hover:from-rose-600 hover:via-pink-600 hover:to-teal-600 shadow-rose-500/25 hover:shadow-rose-500/40 hover:-translate-y-0.5'
        }`}
      >
        {/* Animated sheen background effect */}
        {!isDownloading && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        )}

        <div className="flex items-center gap-3 text-2xl sm:text-3xl font-black tracking-tight mb-1">
          {isDownloading ? (
            <Loader2 className="w-8 h-8 animate-spin text-rose-200" />
          ) : isCompleted ? (
            <CheckCircle2 className="w-8 h-8 text-teal-100" />
          ) : (
            <Download className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
          )}

          <span>
            {isDownloading
              ? 'กำลังบีบอัดไฟล์ ZIP...'
              : isCompleted
              ? 'ดาวน์โหลดไฟล์ ZIP สำเร็จ!'
              : 'โหลดทั้งหมดทีเดียว'}
          </span>
          
          {!isDownloading && !isCompleted && (
            <Sparkles className="w-5 h-5 text-amber-200 animate-pulse hidden sm:inline" />
          )}
        </div>

        <p className="text-white/95 text-xs sm:text-sm font-semibold tracking-wide">
          {isDownloading
            ? statusText
            : `ได้รับครบ ${books.length} ไฟล์ (ไฟล์ zip - เปิดในคอมเพื่อแตกไฟล์+ปริ้น)`}
        </p>

        {/* Live Progress Bar overlay when downloading */}
        {isDownloading && (
          <div className="w-full max-w-md mt-3 bg-black/20 rounded-full h-3 overflow-hidden p-0.5 border border-white/30">
            <div
              className="bg-white h-full rounded-full transition-all duration-200 shadow-sm"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </button>

      {/* Helper caption below button */}
      <div className="mt-2.5 text-center text-xs text-slate-500 font-medium flex items-center justify-center gap-1.5">
        <FileArchive className="w-4 h-4 text-rose-400" />
        <span>ไฟล์อยู่ในรูปแบบ ZIP รองรับ Windows / Mac / iPad / มือถือทุกรุ่น</span>
      </div>
    </div>
  );
};

