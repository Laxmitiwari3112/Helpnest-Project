'use client';

import Link from 'next/link';
import { Bell, Menu, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';

interface TopNavProps {
  userType?: 'customer' | 'worker';
  userName?: string;
  userImage?: string;
  unreadNotifications?: number;
}

export function TopNav({
  userType,
  userName: propUserName,
  userImage,
  unreadNotifications = 0,
}: TopNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const { isLoggedIn, userRole, userName, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
    setProfileMenuOpen(false);
  };

  console.log('TopNav - isLoggedIn:', isLoggedIn, 'userRole:', userRole, 'userName:', userName);
  
  const displayName = propUserName || userName;
  const userTypeToUse = userType || (isLoggedIn && userRole ? (userRole === 'customer' ? 'customer' : 'worker') : undefined);

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-border bg-card shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
              🏠
            </div>
            <span className="text-foreground">HelpNest</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {!userTypeToUse && (
              <>
                <Link href="/" className="text-sm font-medium text-foreground hover:text-primary">
                  Home
                </Link>
                <Link href="/services" className="text-sm font-medium text-foreground hover:text-primary">
                  Services
                </Link>
                <Link href="/how-it-works" className="text-sm font-medium text-foreground hover:text-primary">
                  How It Works
                </Link>
                <Link href="/become-professional" className="text-sm font-medium text-foreground hover:text-primary">
                  Become a Professional
                </Link>
              </>
            )}

            {userTypeToUse === 'customer' && (
              <>
                <Link href="/customer/home" className="text-sm font-medium text-foreground hover:text-primary">
                  Home
                </Link>
                <Link href="/customer/find-workers" className="text-sm font-medium text-foreground hover:text-primary">
                  Find Workers
                </Link>
                <Link href="/customer/bookings" className="text-sm font-medium text-foreground hover:text-primary">
                  My Bookings
                </Link>
                <Link href="/customer/messages" className="text-sm font-medium text-foreground hover:text-primary">
                  Messages
                </Link>
              </>
            )}

            {userTypeToUse === 'worker' && (
              <>
                <Link href="/worker/home" className="text-sm font-medium text-foreground hover:text-primary">
                  Dashboard
                </Link>
                <Link href="/worker/job-requests" className="text-sm font-medium text-foreground hover:text-primary">
                  Job Requests
                </Link>
                <Link href="/worker/my-jobs" className="text-sm font-medium text-foreground hover:text-primary">
                  My Jobs
                </Link>
                <Link href="/worker/earnings" className="text-sm font-medium text-foreground hover:text-primary">
                  Earnings
                </Link>
              </>
            )}
          </div>

          {/* Right section */}
          <div className="flex items-center gap-4">
            {userTypeToUse && (
              <Link href={`/${userTypeToUse === 'customer' ? 'customer' : 'worker'}/notifications`} className="relative">
                <Button variant="ghost" size="icon">
                  <Bell className="w-5 h-5" />
                  {unreadNotifications > 0 && (
                    <span className="absolute top-0 right-0 w-4 h-4 bg-destructive text-xs text-white rounded-full flex items-center justify-center">
                      {unreadNotifications}
                    </span>
                  )}
                </Button>
              </Link>
            )}

            {!userTypeToUse && !isLoggedIn && (
              <>
                <Link href="/login">
                  <Button variant="outline">Log In</Button>
                </Link>
                <Link href="/signup">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Sign Up</Button>
                </Link>
              </>
            )}

            {isLoggedIn && userTypeToUse && (
              <div className="relative">
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center cursor-pointer hover:bg-primary/20 border border-primary/20 transition-colors"
                >
                  <span className="text-sm font-bold text-primary">{displayName?.charAt(0).toUpperCase()}</span>
                </button>
                {profileMenuOpen && (
                  <div className="absolute right-0 top-12 bg-card border border-border rounded-lg shadow-lg z-50 w-48">
                    <Link href={`/${userTypeToUse}/profile`} className="block px-4 py-3 hover:bg-muted text-sm text-foreground border-b border-border">
                      Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 hover:bg-muted text-sm text-foreground flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
