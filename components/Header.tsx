'use client';

import { Bell, Gamepad2 } from 'lucide-react';
import Link from 'next/link';
import { user } from '@/lib/mockData';

export default function Header() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 lg:px-6 h-14"
      style={{
        backgroundColor: '#001208',
        borderBottom: '1px solid #0a2d14',
      }}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-1.5">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #00A155, #003B1F)' }}
        >
          <Gamepad2 size={18} className="text-white" strokeWidth={2.5} />
        </div>
        <span className="text-white font-bold text-xl tracking-widest" style={{ fontFamily: "'Exo 2', sans-serif" }}>
          <span style={{ color: '#0CF285' }}>G</span>AMEHOK
        </span>
      </Link>

      {/* Right side controls */}
      <div className="flex items-center gap-2 lg:gap-3">
        {/* Currency badges */}
        <div className="hidden sm:flex items-center gap-2">
          <div
            className="flex items-center gap-1.5 rounded-full px-3 py-1"
            style={{ backgroundColor: '#0a2d14', border: '1px solid #0a3d1a' }}
          >
            <span className="text-xs">🪙</span>
            <span className="text-white text-xs font-semibold">{user.coins}</span>
          </div>
          <div
            className="flex items-center gap-1.5 rounded-full px-3 py-1"
            style={{ backgroundColor: '#0a2d14', border: '1px solid #0a3d1a' }}
          >
            <span className="text-xs" style={{ color: '#0CF285' }}>💎</span>
            <span className="text-white text-xs font-semibold">{user.gems}</span>
          </div>
        </div>

        {/* Mobile: single compact badge */}
        <div
          className="flex sm:hidden items-center gap-1 rounded-full px-2 py-1"
          style={{ backgroundColor: '#0a2d14', border: '1px solid #0a3d1a' }}
        >
          <span className="text-xs">🪙</span>
          <span className="text-white text-xs font-bold">{user.coins}</span>
        </div>

        {/* Notification bell */}
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
          style={{ backgroundColor: '#0a2d14' }}
        >
          <Bell size={16} className="text-gray-300" />
        </button>

        {/* User avatar + name */}
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #00A155, #007a3d)' }}
          >
            {user.avatar}
          </div>
          <span className="hidden lg:block text-white text-sm font-medium">{user.name}</span>
        </div>
      </div>
    </header>
  );
}
