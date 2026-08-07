'use client';

import React, { useState, use } from 'react';
import { Camera, Sparkles, Image as ImageIcon, Download, RefreshCw, CheckCircle } from 'lucide-react';

export default function GuestPage({ params }: { params: Promise<{ id: string }> }) {
  // แกะค่า params ผ่าน use() 
  const resolvedParams = use(params);
  const eventCode = resolvedParams.id || 'WEDDING-2026';

  const [step, setStep] = useState<'welcome' | 'selfie' | 'gallery'>('welcome');
  const [isSearching, setIsSearching] = useState(false);

  const handleStartSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setStep('gallery');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#2c2a29] font-sans flex flex-col items-center p-4">
      <header className="w-full max-w-md py-4 text-center border-b border-[#e8e2d9] mb-6">
        <h1 className="text-2xl font-serif font-bold text-[#3a3430] tracking-wide">OIL PHOTO</h1>
        <p className="text-xs text-[#8c827a] uppercase tracking-wider mt-0.5">Wedding Photography Gallery</p>
      </header>

      <main className="w-full max-w-md flex-1 flex flex-col justify-center">
        {step === 'welcome' && (
          <div className="bg-white p-6 rounded-3xl border border-[#e8e2d9] shadow-sm text-center space-y-6">
            <div className="w-20 h-20 bg-[#f5ebd9] text-[#8c7a6b] rounded-full flex items-center justify-center mx-auto shadow-inner">
              <Camera className="w-10 h-10" />
            </div>
            <div>
              <span className="text-xs font-semibold text-[#a89988] uppercase tracking-wider">EVENT CODE: {eventCode}</span>
              <h2 className="text-2xl font-serif font-semibold text-[#2c2a29] mt-1">ยินดีต้อนรับแขกผู้มีเกียรติ</h2>
              <p className="text-sm text-[#736a62] mt-2">
                ถ่ายภาพ Selfie ของคุณเพื่อให้ AI ค้นหารูปถ่ายในงานที่มีหน้าของคุณให้อัตโนมัติ
              </p>
            </div>
            <button
              onClick={() => setStep('selfie')}
              className="w-full py-3.5 bg-[#8c7a6b] hover:bg-[#786759] text-white rounded-2xl font-medium shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              ถ่ายรูป Selfie เพื่อสแกนหาภาพ
            </button>
          </div>
        )}

        {step === 'selfie' && (
          <div className="bg-white p-6 rounded-3xl border border-[#e8e2d9] shadow-sm text-center space-y-6">
            <h3 className="text-lg font-serif font-semibold text-[#2c2a29]">วางใบหน้าให้อยู่ในกรอบ</h3>
            <div className="relative w-64 h-64 mx-auto rounded-full border-4 border-dashed border-[#8c7a6b] bg-[#faf8f5] flex items-center justify-center overflow-hidden shadow-inner">
              {isSearching ? (
                <div className="flex flex-col items-center gap-3">
                  <RefreshCw className="w-10 h-10 text-[#8c7a6b] animate-spin" />
                  <p className="text-xs font-medium text-[#8c7a6b]">AI กำลังค้นหาใบหน้า...</p>
                </div>
              ) : (
                <Camera className="w-16 h-16 text-[#d8cfc4]" />
              )}
            </div>
            <p className="text-xs text-[#8c827a]">
              ถอดแมสหรือแว่นตากันแดดออก เพื่อความแม่นยำในการค้นหา
            </p>
            <button
              disabled={isSearching}
              onClick={handleStartSearch}
              className="w-full py-3.5 bg-[#8c7a6b] hover:bg-[#786759] text-white rounded-2xl font-medium shadow-md transition-all disabled:opacity-50"
            >
              {isSearching ? 'กำลังประมวลผล...' : 'สแกนค้นหารูปภาพ'}
            </button>
          </div>
        )}

        {step === 'gallery' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-[#e8e2d9] flex justify-between items-center">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-medium text-[#2c2a29]">พบรูปภาพของคุณ 3 รูป</span>
              </div>
              <button 
                onClick={() => setStep('selfie')}
                className="text-xs text-[#8c827a] font-medium underline"
              >
                สแกนใหม่
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3].map((item) => (
                <div key={item} className="group relative bg-[#ede7de] aspect-[3/4] rounded-2xl overflow-hidden border border-[#e8e2d9] shadow-sm">
                  <div className="absolute inset-0 flex items-center justify-center text-[#8c827a]">
                    <ImageIcon className="w-8 h-8" />
                  </div>
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <button className="w-full py-2 bg-white/90 text-[#2c2a29] rounded-xl text-xs font-medium flex items-center justify-center gap-1 shadow-sm">
                      <Download className="w-3.5 h-3.5" />
                      ดาวน์โหลด
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="py-6 text-center text-xs text-[#a89988]">
        Powered by OIL PHOTO AI
      </footer>
    </div>
  );
}