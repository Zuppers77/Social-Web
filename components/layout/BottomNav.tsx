'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Plus, User } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';

const navItems = [
  { id: 'home', href: '/', label: 'Home', icon: Home },
  { id: 'create', href: '/posts/create', label: '', icon: Plus, isAction: true },
  { id: 'profile', href: '/me', label: 'Profile', icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();
  const user = useAppSelector((state) => state.auth.user);
  const isLoggedIn = !!user;

  return (
    <nav className="fixed bottom-6 inset-x-4 z-50 flex justify-center pointer-events-none">
      <div className="flex items-center justify-between w-full max-w-sm px-8 h-[68px] bg-neutral-950 border border-neutral-900 rounded-[34px] shadow-2xl pointer-events-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href + '/'));
          
          if (item.isAction) {
            if (!isLoggedIn) {
              return (
                <div
                  key={item.href}
                  className="flex items-center justify-center w-[52px] h-[52px] rounded-full bg-primary-300/40 text-white/40 cursor-not-allowed"
                >
                  <item.icon size={26} strokeWidth={2.5} />
                </div>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-center w-[52px] h-[52px] rounded-full bg-primary-300 text-white shadow-lg hover:opacity-90 transition-opacity"
              >
                <item.icon size={26} strokeWidth={2.5} />
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1.5 min-w-[64px] transition-colors ${
                isActive ? 'text-primary-300' : 'text-neutral-100 hover:text-neutral-300'
              }`}
            >
              <item.icon 
                size={22} 
                strokeWidth={isActive ? 2.5 : 2} 
                className={isActive && item.id === 'home' ? 'fill-current' : ''}
              />
              <span className={`text-xs ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

