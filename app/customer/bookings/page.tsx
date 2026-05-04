'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';

import {
  MapPin,
  Calendar,
  MessageSquare,
  ClipboardList,
} from 'lucide-react';

import Link from 'next/link';
import { API_BASE_URL } from '@/config/api';

export default function BookingsPage() {
  const router = useRouter();
  const { isLoggedIn, userRole, token } = useAuth();

  const [filter, setFilter] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isLoggedIn || userRole !== 'customer') {
      router.push('/login');
    }
  }, [isLoggedIn, userRole]);

  useEffect(() => {
    if (!token) return;
    fetchBookings();
  }, [filter, token]);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const statusMap: any = {
        upcoming: 'pending',
        completed: 'completed',
        cancelled: 'cancelled',
      };

      const res = await fetch(
        `${API_BASE_URL}/bookings/my?status=${statusMap[filter]}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (data.success) {
        setBookings(data.data);
      }

    } catch (err) {
      console.error('Bookings fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isLoggedIn || userRole !== 'customer') return null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="customer" unreadNotifications={3} />

      <div className="flex">
        <Sidebar userType="customer" />

        <main className="flex-1 md:ml-64">
          <div className="max-w-5xl mx-auto px-4 py-8">

            {/* Title */}
            <h1 className="text-3xl font-bold mb-6">My Bookings</h1>

            {/* 🔥 PREMIUM TABS */}
            <div className="flex gap-2 mb-8 bg-muted p-1 rounded-lg w-fit">
              {['upcoming', 'completed', 'cancelled'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab as any)}
                  className={`
                    px-5 py-2 text-sm font-medium rounded-md transition-all
                    ${filter === tab
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                    }
                  `}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* 🔄 LOADING */}
            {loading && (
              <p className="text-muted-foreground">Loading bookings...</p>
            )}

            {/* ❌ EMPTY STATE (REAL UX FIX) */}
            {!loading && bookings.length === 0 && (
              <div className="flex flex-col items-center justify-center text-center mt-20">

                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <ClipboardList className="w-10 h-10 text-primary" />
                </div>

                <h2 className="text-xl font-semibold mb-2">
                  No {filter} bookings yet
                </h2>

                <p className="text-muted-foreground max-w-sm mb-6">
                  You haven’t made any {filter} bookings. Start by finding professionals near you.
                </p>

                <Link href="/customer/find-workers">
                  <Button className="bg-primary text-white">
                    Find Workers
                  </Button>
                </Link>
              </div>
            )}

            {/* ✅ BOOKINGS LIST */}
            {!loading && bookings.length > 0 && (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div
                    key={booking._id}
                    className="bg-card border rounded-xl p-5 hover:shadow-md transition"
                  >
                    <div className="flex flex-col md:flex-row md:justify-between gap-4">

                      {/* LEFT */}
                      <div>
                        <h3 className="text-lg font-bold">
                          {booking.serviceId?.title || 'Service'}
                        </h3>

                        <p className="text-sm text-muted-foreground">
                          {booking.professionalId?.name}
                        </p>

                        <div className="flex gap-4 mt-3 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(booking.date).toDateString()}
                          </div>

                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {booking.professionalId?.address || 'Location'}
                          </div>
                        </div>
                      </div>

                      {/* RIGHT */}
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">
                          ₹{booking.totalAmount}
                        </p>

                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {booking.status}
                        </span>

                        <Link href={`/customer/bookings/${booking._id}`}>
                          <Button size="sm" className="mt-2">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Chat
                          </Button>
                        </Link>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </main>
      </div>

      <BottomNav userType="customer" />
    </div>
  );
}