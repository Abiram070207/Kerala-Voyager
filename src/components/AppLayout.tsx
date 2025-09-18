
"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Map as MapIcon, Utensils, Hotel, Train, AlertTriangle, Newspaper, User, Settings, Wand2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { Logo } from '@/components/icons';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { ChatWidget } from '@/components/ChatWidget';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/attractions', label: 'Attractions', icon: MapIcon },
  { href: '/accommodation', label: 'Stay', icon: Hotel },
  { href: '/transport', label: 'Transport', icon: Train },
  { href: '/food', label: 'Food', icon: Utensils },
  { href: '/map', label: 'Map', icon: MapIcon },
  { href: '/trip-advisor', label: 'Trip Advisor', icon: Wand2 },
  { href: '/news', label: 'News', icon: Newspaper },
  { href: '/safety', label: 'Safety', icon: AlertTriangle },
];

const secondaryNavItems = [
    { href: '/profile', label: 'Profile', icon: User },
    { href: '/settings', label: 'Settings', icon: Settings },
]

export function AppLayout({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen w-full">
      {isMobile ? <MobileNav /> : <DesktopSidebar />}
      <main className={cn(
        "min-h-screen transition-all duration-300 ease-in-out",
        isMobile ? "pb-20" : "md:ml-64"
      )}>
        {children}
      </main>
      <ChatWidget />
    </div>
  );
}

function DesktopSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-card border-r flex flex-col z-40">
      <div className="flex items-center justify-center h-20 border-b">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold text-foreground">Kerala Voyager</span>
        </Link>
      </div>
      <nav className="flex-grow p-4 space-y-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.href}>
              <Button
                asChild
                variant={pathname === item.href ? 'default' : 'ghost'}
                className="w-full justify-start"
              >
                <Link href={item.href}>
                  <item.icon className="mr-2 h-5 w-5" />
                  {item.label}
                </Link>
              </Button>
            </li>
          ))}
        </ul>
        <Separator />
         <ul className="space-y-2">
          {secondaryNavItems.map((item) => (
            <li key={item.href}>
              <Button
                asChild
                variant={pathname.startsWith(item.href) ? 'secondary' : 'ghost'}
                className="w-full justify-start"
              >
                <Link href={item.href}>
                  <item.icon className="mr-2 h-5 w-5" />
                  {item.label}
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </nav>
      <Separator />
      <div className="p-4">
        <p className="text-xs text-muted-foreground text-center">© 2024 Kerala Voyager</p>
      </div>
    </aside>
  );
}

function MobileNav() {
  const pathname = usePathname();
  const mobileNavItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/attractions', label: 'Places', icon: MapIcon },
    { href: '/map', label: 'Map', icon: MapIcon },
    { href: '/trip-advisor', label: 'Advisor', icon: Wand2 },
    { href: '/profile', label: 'Profile', icon: User },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-card border-t shadow-[0_-2px_10px_rgba(0,0,0,0.1)] z-40 flex justify-around items-center">
      {mobileNavItems.map((item) => ( 
        <Link href={item.href} key={item.href}
          className={cn(
            "flex flex-col items-center justify-center text-muted-foreground transition-colors w-1/5",
            pathname === item.href ? 'text-primary' : 'hover:text-foreground'
          )}
        >
          <div className="relative">
            <item.icon className="h-6 w-6" />
            {pathname === item.href && (
              <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-primary primary-glow"></span>
            )}
          </div>
          <span className="text-xs mt-1 font-medium">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
