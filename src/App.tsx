import React, { useState, useEffect } from 'react';
import { PackageConfig, PdfBook } from './types';
import { INITIAL_PACKAGE_CONFIG, INITIAL_PDF_BOOKS } from './data/mockBooks';
import { Header } from './components/Header';
import { NoticeCard } from './components/NoticeCard';
import { DownloadAllButton } from './components/DownloadAllButton';
import { BookGrid } from './components/BookGrid';
import { PdfPreviewModal } from './components/PdfPreviewModal';
import { AdminModal } from './components/AdminModal';
import { Toast } from './components/Toast';

export default function App() {
  // Load initial states or restore from localStorage
  const [config, setConfig] = useState<PackageConfig>(() => {
    const saved = localStorage.getItem('pdf_package_config');
    return saved ? JSON.parse(saved) : INITIAL_PACKAGE_CONFIG;
  });

  const [books, setBooks] = useState<PdfBook[]>(() => {
    const saved = localStorage.getItem('pdf_books_list_v4');
    const list: PdfBook[] = saved ? JSON.parse(saved) : INITIAL_PDF_BOOKS;
    return list.map((b) => ({ ...b, category: 'สมุดระบายสี' }));
  });

  const [previewBook, setPreviewBook] = useState<PdfBook | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Persist config & books
  useEffect(() => {
    localStorage.setItem('pdf_package_config', JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem('pdf_books_list_v4', JSON.stringify(books));
  }, [books]);

  const handleShareLink = () => {
    const currentUrl = window.location.href;
    navigator.clipboard.writeText(currentUrl).then(() => {
      setToastMessage('ก๊อปปี้ลิงก์ดาวน์โหลดสำเร็จแล้ว! ส่งให้ลูกค้าหรือร้านปริ้นท์ได้เลย');
    }).catch(() => {
      setToastMessage(`คัดลอกลิงก์นี้: ${currentUrl}`);
    });
  };

  const handleSaveConfig = (newConfig: PackageConfig) => {
    setConfig(newConfig);
    setToastMessage('บันทึกการตั้งค่าหน้าเว็บสำเร็จแล้ว');
  };

  const handleAddBook = (newBook: PdfBook) => {
    setBooks((prev) => [...prev, newBook]);
    setToastMessage(`เพิ่ม "${newBook.title}" เรียบร้อยแล้ว`);
  };

  const handleUpdateBook = (updatedBook: PdfBook) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === updatedBook.id ? updatedBook : b))
    );
    setToastMessage(`อัปเดตข้อมูล "${updatedBook.title}" เรียบร้อยแล้ว`);
  };

  const handleDeleteBook = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
    setToastMessage('ลบไฟล์ออกจากรายการเรียบร้อยแล้ว');
  };

  const handleResetDefault = () => {
    setConfig(INITIAL_PACKAGE_CONFIG);
    setBooks(INITIAL_PDF_BOOKS);
    localStorage.removeItem('pdf_package_config');
    localStorage.removeItem('pdf_books_list');
    setToastMessage('คืนค่าเริ่มต้นโปรโมชั่น 50 เล่มเรียบร้อยแล้ว');
  };

  // Ensure book numbers are always sequentially numbered starting from 1 to N
  const displayBooks = books.map((b, idx) => ({
    ...b,
    bookNumber: idx + 1,
  }));

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-900 font-sans antialiased selection:bg-rose-500 selection:text-white flex flex-col justify-between relative overflow-x-hidden">
      
      {/* Background Ambient Gradient Glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-radial from-rose-100/30 via-amber-50/20 to-transparent pointer-events-none -z-10" />

      {/* Top Banner Header */}
      <div>
        <Header
          config={config}
          onOpenAdmin={() => setIsAdminOpen(true)}
          onShareLink={handleShareLink}
        />

        {/* Main Content Area */}
        <main className="max-w-4xl mx-auto px-4 py-8 sm:py-10 space-y-8">
          
          {/* Information / Instruction Card for PC & Print Shop */}
          <NoticeCard
            config={config}
            onShareLink={handleShareLink}
          />

          {/* Giant Download All ZIP Button */}
          <DownloadAllButton
            books={displayBooks}
            config={config}
          />

          {/* Divider & Grid of Books */}
          <BookGrid
            books={displayBooks}
            onSelectPreview={(book) => setPreviewBook(book)}
          />

        </main>
      </div>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-rose-100/80 bg-white/60 backdrop-blur-md text-center text-xs text-slate-500">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-black text-rose-500">แม่จอยสตอรี่</span>
            <span>© {new Date().getFullYear()} {config.packageName || "สมุดระบายสีเป็น PDF"}</span>
          </div>
          <span className="text-slate-400 font-medium">สนุก · เรียนรู้ · พัฒนาการดี · ดาวน์โหลดปุ๊บ ปริ้นท์ได้เลย!</span>
        </div>
      </footer>

      {/* Modals */}
      <PdfPreviewModal
        book={previewBook}
        onClose={() => setPreviewBook(null)}
      />

      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        config={config}
        onSaveConfig={handleSaveConfig}
        books={displayBooks}
        onAddBook={handleAddBook}
        onUpdateBook={handleUpdateBook}
        onDeleteBook={handleDeleteBook}
        onResetDefault={handleResetDefault}
      />

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage('')}
      />

    </div>
  );
}
