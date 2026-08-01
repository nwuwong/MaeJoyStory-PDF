import React from 'react';
import { PackageConfig } from '../types';
import { Monitor, Store, ArrowRight, Printer } from 'lucide-react';

interface NoticeCardProps {
  config: PackageConfig;
  onShareLink: () => void;
}

export const NoticeCard: React.FC<NoticeCardProps> = ({ config, onShareLink }) => {
  return (
    <div className="bg-gradient-to-br from-white via-rose-50/40 to-amber-50/30 border border-rose-100/80 rounded-3xl p-5 sm:p-6 shadow-sm leading-relaxed space-y-4">
      {/* Notice 1: PC vs Mobile Tip */}
      <div className="flex items-start gap-3.5">
        <div className="p-2.5 rounded-2xl bg-rose-500/10 text-rose-600 shrink-0 mt-0.5 border border-rose-200/50">
          <Monitor className="w-5 h-5" />
        </div>
        <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
          {config.noticePcText}
        </p>
      </div>

      <hr className="border-rose-100/80 my-2" />

      {/* Notice 2: Print Shop Link Sharing */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-2xl bg-teal-500/10 text-teal-700 shrink-0 mt-0.5 border border-teal-200/50">
            <Store className="w-5 h-5" />
          </div>
          <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
            {config.noticeShopText}
          </p>
        </div>

        <button
          onClick={onShareLink}
          id="copy-shop-link-btn"
          className="self-start sm:self-center shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition active:scale-95 cursor-pointer"
        >
          <Printer className="w-4 h-4 text-rose-400" />
          <span>ก๊อปปี้ลิงก์ส่งร้าน</span>
          <ArrowRight className="w-4 h-4 text-slate-400" />
        </button>
      </div>
    </div>
  );
};

