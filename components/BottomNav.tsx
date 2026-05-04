'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Calendar, MessageSquare, User, FileText, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BottomNavProps {
  userType: 'customer' | 'worker';
}

export function BottomNav({ userType }: BottomNavProps) {
  const pathname = usePathname();

  const customerItems = [
    { icon: Home, label: 'Home', href: '/customer/home' },
    { icon: Search, label: 'Services', href: '/customer/find-workers' },
    { icon: Calendar, label: 'Bookings', href: '/customer/bookings' },
    { icon: MessageSquare, label: 'Messages', href: '/customer/messages' },
    { icon: User, label: 'Profile', href: '/customer/profile' },
  ];

  const workerItems = [
    { icon: Home, label: 'Home', href: '/worker/home' },
    { icon: FileText, label: 'Jobs', href: '/worker/job-requests' },
    { icon: Calendar, label: 'Bookings', href: '/worker/bookings' },
    { icon: MessageSquare, label: 'Messages', href: '/worker/messages' },
    { icon: User, label: 'Profile', href: '/worker/profile' },
  ];

  const items = userType === 'customer' ? customerItems : workerItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card md:hidden">
      <div className="flex items-center justify-around h-16">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1 flex-1 py-2">
              <Icon
                className={cn(
                  'w-5 h-5',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )}
              />
              <span
                className={cn(
                  'text-xs font-medium',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
