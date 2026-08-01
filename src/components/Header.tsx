import React from 'react';
import { PackageConfig } from '../types';
import { Settings, ShieldCheck, Share2, Sparkles, CheckCircle2, Heart, Brain, PenTool, Hand } from 'lucide-react';

interface HeaderProps {
  config: PackageConfig;
  onOpenAdmin: () => void;
  onShareLink: () => void;
}

export const Header: React.FC<HeaderProps> = ({ config, onOpenAdmin, onShareLink }) => {
  return (
    <header className="relative overflow-hidden bg-white/80 backdrop-blur-md border-b border-rose-100/80 pt-6 pb-10">
      {/* Background ambient lighting gradients */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-72 bg-gradient-to-tr from-rose-300/20 via-amber-200/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        {/* Top Navbar Actions */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            {/* Brand Logo Avatar Accent */}
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-500 via-pink-500 to-teal-400 p-0.5 shadow-md shadow-rose-500/20">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center font-extrabold text-rose-500 text-lg">
                MJ
              </div>
            </div>
            <div className="text-left">
              <div className="text-xs font-extrabold tracking-wide text-rose-600 uppercase">
                แม่จอยสตอรี่
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                สมุดระบายสีเป็น PDF
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onShareLink}
              id="share-link-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition active:scale-95 cursor-pointer"
              title="คัดลอกลิงก์ส่งให้ร้านปริ้นหรือลูกค้า"
            >
              <Share2 className="w-3.5 h-3.5 text-rose-500" />
              <span>แชร์ลิงก์นี้</span>
            </button>

            {config.allowAdminEdit && (
              <button
                onClick={onOpenAdmin}
                id="open-admin-btn"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold transition active:scale-95 cursor-pointer"
                title="จัดการไฟล์และตั้งค่าหน้าเว็บ"
              >
                <Settings className="w-3.5 h-3.5 text-rose-500" />
                <span className="hidden sm:inline">จัดการหน้าเว็บ</span>
              </button>
            )}
          </div>
        </div>

        {/* Centered Main Apple-Style Hero Content */}
        <div className="flex flex-col items-center justify-center text-center space-y-3.5 mt-2">
          {/* Badge 1: Official License */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-rose-600 text-xs font-bold shadow-xs">
            <ShieldCheck className="w-4 h-4 text-rose-500" />
            <span>ลิงก์ดาวน์โหลดลิขสิทธิ์แท้สำหรับลูกค้า</span>
          </div>

          {/* Badge 2: Product Ready */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-teal-50 border border-teal-200/80 text-teal-700 text-xs sm:text-sm font-bold">
            <CheckCircle2 className="w-4 h-4 text-teal-500" />
            <span>สินค้าของคุณพร้อมแล้ว</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 drop-shadow-xs pt-1">
            <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-teal-600 bg-clip-text text-transparent">
              {config.packageName || "โปร 2 · ครบ 50 เล่ม"}
            </span>
          </h1>

          {/* Subtitle Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-400/15 border border-amber-300 text-amber-800 text-sm sm:text-base font-extrabold shadow-xs">
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
            <span>{config.packageSubtitle || "ได้รับทั้งหมด 50 ไฟล์"}</span>
          </div>

          {/* Development benefits pills matching logo */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-700">
              <Brain className="w-3.5 h-3.5 text-rose-500" /> สมาธิ
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-700">
              <PenTool className="w-3.5 h-3.5 text-amber-500" /> จินตนาการ
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-700">
              <Hand className="w-3.5 h-3.5 text-teal-500" /> กล้ามเนื้อมือ
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purple-50 border border-purple-100 text-purple-700">
              <Heart className="w-3.5 h-3.5 text-purple-500" /> ความคิดสร้างสรรค์
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};


