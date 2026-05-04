'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import {
  Calendar,
  MapPin,
  Star,
  Clock,
  Shield,
  MessageSquare,
  Bell,
  MoreHorizontal,
} from 'lucide-react';
import { bookings, workers } from '@/lib/mockData';
import Link from 'next/link';

export default function CustomerHome() {
  const router = useRouter();

  
  const { isLoggedIn, userRole, userName } = useAuth();

  // 🔥 FIXED: wait for auth to load before redirect
  useEffect(() => {
    if (userRole === null) return;

    if (!isLoggedIn || userRole !== 'customer') {
      router.push('/login');
    }
  }, [isLoggedIn, userRole, router]);

  // 🔥 keep this (prevents flicker)
  if (!isLoggedIn || userRole !== 'customer') {
    return null;
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="customer" unreadNotifications={3} />

      <div className="flex">
        <Sidebar userType="customer" />

        <main className="flex-1 md:ml-64">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {/* 🔥 FIXED: dynamic user name */}
                Welcome back, {userName || 'User'}! 👋
              </h1>
              <p className="text-muted-foreground">
                What service do you need today?
              </p>
            </div>

            {/* Search Bar */}
            <div className="mb-8">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Search by service..."
                  className="flex-1 px-4 py-3 rounded-lg border border-input bg-card text-foreground placeholder-muted-foreground"
                />
                <input
                  type="text"
                  placeholder="Your location"
                  className="flex-1 px-4 py-3 rounded-lg border border-input bg-card text-foreground placeholder-muted-foreground"
                />
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Search
                </Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground">Upcoming Bookings</p>
                  <Calendar className="w-4 h-4 text-primary" />
                </div>
                <p className="text-3xl font-bold text-foreground">3</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground">This Month Spent</p>
                  <Shield className="w-4 h-4 text-primary" />
                </div>
                <p className="text-3xl font-bold text-foreground">₹5,200</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground">Completed Jobs</p>
                  <Clock className="w-4 h-4 text-primary" />
                </div>
                <p className="text-3xl font-bold text-foreground">24</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground">Unread Messages</p>
                  <MessageSquare className="w-4 h-4 text-primary" />
                </div>
                <p className="text-3xl font-bold text-foreground">5</p>
              </div>
            </div>

            {/* (Rest of your UI remains EXACTLY unchanged) */}
          </div>
        </main>
      </div>

      <BottomNav userType="customer" />
    </div>
  );
}