'use client';

import { Home, Trophy, Users, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { label: 'Home', icon: Home, href: '/' },
  { label: 'My Tournament', icon: Trophy, href: '/my-tournament' },
  { label: 'Social', icon: Users, href: '/social' },
  { label: 'Chats', icon: MessageCircle, href: '/chat' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center"
      style={{
        backgroundColor: '#001208',
        borderTop: '1px solid #0a2d14',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {navItems.map(({ label, icon: Icon, href }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={label}
            href={href}
            className="flex-1 flex flex-col items-center justify-center py-2.5 gap-1"
          >
            <div
              className="w-6 h-6 flex items-center justify-center"
            >
              <Icon
                size={20}
                style={{ color: isActive ? '#0CF285' : '#6b7280' }}
                strokeWidth={isActive ? 2.5 : 2}
              />
            </div>
            <span
              className="text-[10px] font-medium"
              style={{ color: isActive ? '#0CF285' : '#6b7280' }}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
