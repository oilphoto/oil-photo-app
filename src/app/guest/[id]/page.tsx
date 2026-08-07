'use client';

import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Camera, QrCode, UploadCloud, Images, RefreshCw, CheckCircle2 } from 'lucide-react';

export default function PhotographerDashboard() {
  const [eventName, setEventName] = useState('งานแต่งงานคุณ B & A');
  const [eventCode, setEventCode] = useState('WEDDING-2026');
  const [photosCount, setPhotosCount] = useState(128);
  const [isSyncing, setIsSyncing] = useState(true);
  const [guestUrl, setGuestUrl] = useState('');

  // ดึง Domain จริงจากเบราว์เซอร์อัตโนมัติ เพื่อไม่ให้ติด 404
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const currentOrigin = window.location.origin;
      setGuestUrl(`${currentOrigin}/guest/${eventCode}`);
    }
  }, [eventCode]);

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#2c2a29] font-sans">
      {/* Navbar Header */}
      <header className="border-b border-[#e8e2d9] bg-[#ffffff]/80 backdrop-blur-md sticky top-0 z-10 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-[#8c7a6b] text-white p-2 rounded-xl shadow-sm">
            <Camera className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-serif font-bold tracking-wide text-[#3a3430]">OIL PHOTO</h1>
            <p className="text-xs text-[#8c827a] font-medium">QR CODE & AI FACE SEARCH</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs bg-[#f2ede4] px-3 py-1.5 rounded-full text-[#6b5e52]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          USB Auto-Sync Active
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Panel: Event Info & USB Status */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Card: Current Active Event */}
          <div className="bg-white p-6 rounded-2xl border border-[#e8e2d9] shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#a89988]">Active Event</span>
                <h2 className="text-2xl font-serif font-semibold text-[#2c2a29] mt-1">{eventName}</h2>
              </div>
              <span className="bg-[#f5ebd9] text-[#8c6b3f] text-xs px-3 py-1 rounded-full font-medium">
                Code: {eventCode}
              </span>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-[#faf8f5] p-4 rounded-xl border border-[#ede7de]">
                <div className="flex items-center gap-2 text-[#8c827a] text-sm mb-1">
                  <Images className="w-4 h-4" />
                  <span>รูปภาพในระบบ</span>
                </div>
                <div className="text-3xl font-bold text-[#3a3430]">{photosCount} <span className="text-sm font-normal text-[#8c827a]">รูป</span></div>
              </div>

              <div className="bg-[#faf8f5] p-4 rounded-xl border border-[#ede7de]">
                <div className="flex items-center gap-2 text-[#8c827a] text-sm mb-1">
                  <UploadCloud className="w-4 h-4" />
                  <span>พื้นที่ Google Drive</span>
                </div>
                <div className="text-3xl font-bold text-[#3a3430]">0.4 <span className="text-sm font-normal text-[#8c827a]">/ 5,000 GB</span></div>
              </div>
            </div>
          </div>

          {/* Card: USB Tethering Status */}
          <div className="bg-white p-6 rounded-2xl border border-[#e8e2d9] shadow-sm">
            <h3 className="font-semibold text-lg text-[#2c2a29] mb-3 flex items-center gap-2">
              <RefreshCw className={`w-5 h-5 text-[#8c7a6b] ${isSyncing ? 'animate-spin' : ''}`} />
              สถานะการเชื่อมต่อสาย USB (Tethering)
            </h3>
            <p className="text-sm text-[#736a62] mb-4">
              เมื่อกดถ่ายรูปจากกล้อง ไฟล์ JPEG จะถูกส่งลงโฟลเดอร์ในคอมพิวเตอร์และย่อส่งขึ้น Cloud อัตโนมัติทันที (ไม่มีลายน้ำ)
            </p>
            <div className="bg-[#fdfbf7] p-4 rounded-xl border border-[#ede7de] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="text-sm font-medium text-[#3a3430]">Watching folder: C:\EventPhotos</p>
                  <p className="text-xs text-[#8c827a]">พร้อมรับไฟล์ภาพใหม่จากสาย USB</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Panel: Guest QR Code Display */}
        <div className="bg-white p-6 rounded-2xl border border-[#e8e2d9] shadow-sm flex flex-col items-center justify-center text-center">
          <div className="bg-[#f5ebd9]/50 text-[#8c6b3f] p-3 rounded-full mb-3">
            <QrCode className="w-8 h-8" />
          </div>
          <h3 className="font-serif font-semibold text-xl text-[#2c2a29] mb-1">QR Code สำหรับแขก</h3>
          <p className="text-xs text-[#8c827a] mb-6">ตั้งโชว์หรือพิมพ์ให้แขกสแกนค้นหารูปถ่ายด้วย AI</p>

          {/* Generated QR Code */}
          <div className="p-4 bg-white rounded-2xl border-2 border-[#e8e2d9] shadow-md mb-6">
            {guestUrl ? (
              <QRCodeSVG value={guestUrl} size={180} fgColor="#2c2a29" bgColor="#ffffff" />
            ) : (
              <div className="w-[180px] h-[180px] bg-[#faf8f5] flex items-center justify-center text-xs text-[#8c827a]">
                กำลังสร้าง QR Code...
              </div>
            )}
          </div>

          <p className="text-xs font-mono text-[#8c827a] bg-[#faf8f5] px-3 py-1.5 rounded-lg border border-[#ede7de] max-w-full truncate">
            {guestUrl || 'กำลังโหลด URL...'}
          </p>
        </div>

      </main>
    </div>
  );
}