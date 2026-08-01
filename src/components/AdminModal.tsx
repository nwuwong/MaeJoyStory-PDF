import React, { useState } from 'react';
import { PackageConfig, PdfBook } from '../types';
import { X, Save, Plus, Trash2, Edit3, RotateCcw, Upload } from 'lucide-react';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: PackageConfig;
  onSaveConfig: (newConfig: PackageConfig) => void;
  books: PdfBook[];
  onAddBook: (newBook: PdfBook) => void;
  onUpdateBook?: (updatedBook: PdfBook) => void;
  onDeleteBook: (id: string) => void;
  onResetDefault: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
  books,
  onAddBook,
  onUpdateBook,
  onDeleteBook,
  onResetDefault,
}) => {
  const [formConfig, setFormConfig] = useState<PackageConfig>({ ...config });
  const [activeTab, setActiveTab] = useState<'config' | 'books' | 'add'>('config');

  // New book state
  const [newTitle, setNewTitle] = useState('');
  const [newPageCount, setNewPageCount] = useState(25);
  const [newCoverImage, setNewCoverImage] = useState<string>('');

  // Edit book state
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editPageCount, setEditPageCount] = useState(25);
  const [editCoverImage, setEditCoverImage] = useState<string>('');

  if (!isOpen) return null;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setNewCoverImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setEditCoverImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const startEditing = (b: PdfBook) => {
    setEditingBookId(b.id);
    setEditTitle(b.title);
    setEditPageCount(b.pageCount);
    setEditCoverImage(b.thumbnailUrl || '');
  };

  const cancelEditing = () => {
    setEditingBookId(null);
    setEditTitle('');
    setEditPageCount(25);
    setEditCoverImage('');
  };

  const handleSaveBookEdit = (b: PdfBook) => {
    if (!editTitle.trim()) return;
    const updatedBook: PdfBook = {
      ...b,
      title: editTitle.trim(),
      pageCount: Number(editPageCount) || b.pageCount,
      thumbnailUrl: editCoverImage || undefined,
    };
    onUpdateBook?.(updatedBook);
    cancelEditing();
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig(formConfig);
    onClose();
  };

  const handleAddNewBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const nextBookNum = books.length + 1;
    const newBookItem: PdfBook = {
      id: `custom-book-${Date.now()}`,
      bookNumber: nextBookNum,
      title: newTitle.trim(),
      category: 'สมุดระบายสี',
      pageCount: Number(newPageCount) || 20,
      fileSizeMb: Number((5 + Math.random() * 10).toFixed(1)),
      thumbnailUrl: newCoverImage || undefined,
      themeColor: '#e11d48',
      description: `สมุดระบายสี เล่มที่ ${nextBookNum}`,
      tags: ['สมุดระบายสี'],
    };

    onAddBook(newBookItem);
    setNewTitle('');
    setNewCoverImage('');
    setActiveTab('books');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col border border-slate-200">
        
        {/* Admin Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Edit3 className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-amber-300">
              จัดการระบบดาวน์โหลด (Admin Portal)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-4 pt-3 gap-2 text-sm font-semibold text-slate-600">
          <button
            onClick={() => setActiveTab('config')}
            className={`pb-2.5 px-3 border-b-2 transition ${
              activeTab === 'config'
                ? 'border-amber-500 text-amber-700 font-bold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            ตั้งค่าชื่อโปรโมชั่น & ข้อความ
          </button>
          <button
            onClick={() => setActiveTab('books')}
            className={`pb-2.5 px-3 border-b-2 transition ${
              activeTab === 'books'
                ? 'border-amber-500 text-amber-700 font-bold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            รายการไฟล์ ({books.length})
          </button>
          <button
            onClick={() => setActiveTab('add')}
            className={`pb-2.5 px-3 border-b-2 transition ${
              activeTab === 'add'
                ? 'border-amber-500 text-amber-700 font-bold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            + เพิ่มเล่มใหม่
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 overflow-y-auto flex-1 bg-white">
          
          {/* TAB 1: Config Form */}
          {activeTab === 'config' && (
            <form onSubmit={handleSaveConfig} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ชื่อแพ็กเกจ/หัวข้อใหญ่ (Package Title)
                </label>
                <input
                  type="text"
                  value={formConfig.packageName}
                  onChange={(e) => setFormConfig({ ...formConfig, packageName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none text-sm font-semibold"
                  placeholder="เช่น โปร 2 · ครบ 50 เล่ม"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ข้อความรองป้ายสีเหลือง (Subtitle Badge)
                </label>
                <input
                  type="text"
                  value={formConfig.packageSubtitle}
                  onChange={(e) => setFormConfig({ ...formConfig, packageSubtitle: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none text-sm"
                  placeholder="เช่น ได้รับทั้งหมด 50 ไฟล์"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  คำแนะนำคำเตือนเปิดในคอม (PC Notice Box)
                </label>
                <textarea
                  rows={2}
                  value={formConfig.noticePcText}
                  onChange={(e) => setFormConfig({ ...formConfig, noticePcText: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none text-xs leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  คำแนะนำกรณีไปปริ้นที่ร้าน (Print Shop Notice)
                </label>
                <textarea
                  rows={2}
                  value={formConfig.noticeShopText}
                  onChange={(e) => setFormConfig({ ...formConfig, noticeShopText: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none text-xs leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ชื่อไฟล์ ZIP เวลาดาวน์โหลดทั้งหมด
                </label>
                <input
                  type="text"
                  value={formConfig.zipFilename}
                  onChange={(e) => setFormConfig({ ...formConfig, zipFilename: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none text-sm font-mono"
                  required
                />
              </div>

              <div className="pt-2 flex justify-between items-center border-t border-slate-100">
                <button
                  type="button"
                  onClick={onResetDefault}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>คืนค่าเริ่มต้น 50 เล่ม</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>บันทึกการตั้งค่า</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: Book List */}
          {activeTab === 'books' && (
            <div className="space-y-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-500">
                  รายการ PDF ในระบบ ({books.length} เล่ม)
                </span>
                <button
                  onClick={() => setActiveTab('add')}
                  className="text-xs text-rose-600 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>เพิ่มเล่มใหม่</span>
                </button>
              </div>

              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden max-h-[400px] overflow-y-auto">
                {books.map((b, index) => {
                  const displayBookNumber = index + 1;
                  const isEditing = editingBookId === b.id;

                  if (isEditing) {
                    return (
                      <div key={b.id} className="p-3 bg-rose-50/50 border-l-4 border-rose-500 space-y-3">
                        <div className="flex justify-between items-center text-xs font-bold text-rose-600">
                          <span>แก้ไขข้อมูล: เล่ม {displayBookNumber}</span>
                          <button
                            type="button"
                            onClick={cancelEditing}
                            className="text-slate-400 hover:text-slate-600 p-1"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            ชื่อสมุดระบายสี
                          </label>
                          <input
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-rose-500 outline-none"
                            placeholder="ชื่อสมุดระบายสี..."
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3 items-center">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              จำนวนหน้า
                            </label>
                            <input
                              type="number"
                              value={editPageCount}
                              onChange={(e) => setEditPageCount(Number(e.target.value))}
                              className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-rose-500 outline-none"
                              min={1}
                              max={200}
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              ภาพหน้าปก
                            </label>
                            <label className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-slate-300 hover:border-rose-400 rounded-lg text-xs font-medium cursor-pointer transition">
                              <Upload className="w-3.5 h-3.5 text-rose-500" />
                              <span>{editCoverImage ? 'เปลี่ยนภาพ' : 'อัพโหลดภาพ'}</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleEditImageChange}
                                className="hidden"
                              />
                            </label>
                          </div>
                        </div>

                        {editCoverImage && (
                          <div className="relative w-20 h-24 border border-slate-200 rounded-lg overflow-hidden bg-white p-1">
                            <img src={editCoverImage} alt="Cover preview" className="w-full h-full object-contain rounded" />
                            <button
                              type="button"
                              onClick={() => setEditCoverImage('')}
                              className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-0.5"
                              title="ลบภาพ"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        )}

                        <div className="flex justify-end gap-2 pt-1">
                          <button
                            type="button"
                            onClick={cancelEditing}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 text-xs font-semibold hover:bg-slate-50 transition"
                          >
                            ยกเลิก
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSaveBookEdit(b)}
                            className="inline-flex items-center gap-1 px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-xs"
                          >
                            <Save className="w-3.5 h-3.5" />
                            <span>บันทึก</span>
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={b.id} className="p-3 flex items-center justify-between hover:bg-slate-50 transition">
                      <div className="flex items-center gap-3">
                        {b.thumbnailUrl ? (
                          <img
                            src={b.thumbnailUrl}
                            alt={b.title}
                            className="w-10 h-12 object-contain rounded border border-slate-200 bg-white"
                          />
                        ) : (
                          <div className="w-10 h-12 rounded border border-slate-200 bg-rose-50 flex items-center justify-center text-[10px] font-bold text-rose-500">
                            #{displayBookNumber}
                          </div>
                        )}

                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-extrabold text-rose-600">
                              เล่ม {displayBookNumber}
                            </span>
                            <span className="text-sm font-semibold text-slate-800">
                              · {b.title}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {b.pageCount} หน้า • {b.fileSizeMb} MB
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => startEditing(b)}
                          className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                          title="แก้ไขเล่มนี้"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDeleteBook(b.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="ลบเล่มนี้"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: Add New Book */}
          {activeTab === 'add' && (
            <form onSubmit={handleAddNewBookSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ชื่อสมุดระบายสี
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none text-sm font-medium"
                  placeholder="เช่น เล่ม 51 · ลายสัตว์ป่ามหาสนุก"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  จำนวนหน้า
                </label>
                <input
                  type="number"
                  value={newPageCount}
                  onChange={(e) => setNewPageCount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none text-sm font-medium"
                  min={1}
                  max={200}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  อัพโหลดภาพหน้าปก
                </label>
                {newCoverImage ? (
                  <div className="relative w-36 h-44 border border-rose-200 rounded-2xl overflow-hidden bg-rose-50/30 flex items-center justify-center group p-2 shadow-sm">
                    <img src={newCoverImage} alt="Cover preview" className="w-full h-full object-contain rounded-lg" />
                    <button
                      type="button"
                      onClick={() => setNewCoverImage('')}
                      className="absolute top-2 right-2 bg-rose-600 text-white rounded-full p-1 shadow-md hover:bg-rose-700 transition"
                      title="ลบภาพหน้าปกนี้"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="border-2 border-dashed border-slate-300 hover:border-rose-400 rounded-2xl p-5 flex flex-col items-center justify-center cursor-pointer bg-slate-50 hover:bg-rose-50/30 transition text-center group">
                    <Upload className="w-6 h-6 text-slate-400 group-hover:text-rose-500 mb-1.5 transition-colors" />
                    <span className="text-xs font-bold text-slate-700 group-hover:text-rose-600">
                      คลิกเพื่อเลือกไฟล์ภาพหน้าปก (JPG, PNG, WEBP)
                    </span>
                    <span className="text-[11px] text-slate-400 mt-0.5">
                      หรือลากภาพมาวางเพื่อตั้งค่าเป็นภาพหน้าปกประจำเล่ม
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-sm shadow-md transition active:scale-95 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>เพิ่มเล่มนี้เข้าในระบบ</span>
                </button>
              </div>
            </form>
          )}

        </div>

      </div>
    </div>
  );
};
