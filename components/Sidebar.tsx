'use client';

import { Home, Trophy, Users, MessageSquare, LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { label: 'Home', icon: Home, href: '/' },
  { label: 'My Tournament', icon: Trophy, href: '' },
  { label: 'Social', icon: Users, href: '' },
  { label: 'Chat', icon: MessageSquare, href: '' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="hidden lg:flex flex-col fixed left-0 top-14 bottom-0 w-[248px] z-40 pt-4 pb-6"
      style={{
        backgroundColor: '#001208',
        borderRight: '1px solid #0a2d14',
      }}
    >
      <nav className="flex-1 flex flex-col gap-1 px-3">
        {navItems.map(({ label, icon: Icon, href }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={label}
              href={href}
              className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group"
              style={{
                background: isActive
                  ? 'linear-gradient(180deg, #4D5A53 0%, #182920 100%)'  // 👈 gradient from Figma
                  : 'transparent',
                color: isActive ? '#ffffff' : '#9ca3af',
              }}
            >
              <Icon
                size={18}
                className="transition-colors"
                style={{ color: isActive ? '#ffffff' : '#6b7280' }}
              />
              <span
                className="text-sm font-medium transition-colors"
                style={{ color: isActive ? '#ffffff' : '#9ca3af' }}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3">
        <button
          className="flex items-center gap-3 px-4 py-3 rounded-lg w-full transition-colors hover:bg-[#0a2d14]"
          style={{ color: '#ef4444' }}
        >
          <LogOut size={18} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
