'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
  Home,
  Search,
  Calendar,
  DollarSign,
  MessageSquare,
  Star,
  User,
  Settings,
  LogOut,
  FileText,
  Clock,
  Eye,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  userType: 'customer' | 'worker';
}

const customerMenuItems = [
  { icon: Home, label: 'Home', href: '/customer/home' },
  { icon: Search, label: 'Find Workers', href: '/customer/find-workers' },
  { icon: Calendar, label: 'My Bookings', href: '/customer/bookings' },
  { icon: MessageSquare, label: 'Messages', href: '/customer/messages' },
  { icon: Star, label: 'My Reviews', href: '/customer/reviews' },
  { icon: User, label: 'Profile', href: '/customer/profile' },
  { icon: Settings, label: 'Settings', href: '/customer/settings' },
];

const workerMenuItems = [
  { icon: Home, label: 'Dashboard', href: '/worker/home' },
  { icon: FileText, label: 'Job Requests', href: '/worker/job-requests' },
  { icon: Calendar, label: 'My Jobs', href: '/worker/my-jobs' },
  { icon: DollarSign, label: 'Earnings', href: '/worker/earnings' },
  { icon: Calendar, label: 'Bookings', href: '/worker/bookings' },
  { icon: Star, label: 'Reviews', href: '/worker/reviews' },
  { icon: MessageSquare, label: 'Messages', href: '/worker/messages' },
  { icon: User, label: 'Profile', href: '/worker/profile' },
  { icon: Clock, label: 'Availability', href: '/worker/availability' },
  { icon: FileText, label: 'Services', href: '/worker/services' },
  { icon: Settings, label: 'Settings', href: '/worker/settings' },
];

export function Sidebar({ userType }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const menuItems = userType === 'customer' ? customerMenuItems : workerMenuItems;

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <aside className="hidden md:flex flex-col w-64 border-r border-border bg-sidebar fixed left-0 top-16 h-[calc(100vh-4rem)]">
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors cursor-pointer',
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="border-t border-sidebar-border p-4">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
