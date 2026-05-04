'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { API_BASE_URL } from '@/config/api';

export default function BookingsPage() {
  const router = useRouter();
  const { isLoggedIn, userRole, token, mounted } = useAuth();

  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // 🔒 AUTH GUARD
  useEffect(() => {
    if (!mounted) return;

    if (!isLoggedIn || userRole !== 'worker') {
      router.push('/login');
    }
  }, [mounted, isLoggedIn, userRole]);

  // 📡 FETCH BOOKINGS
  useEffect(() => {
    if (!mounted || !token) return;

    fetchBookings();
  }, [mounted, token]);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `${API_BASE_URL}/bookings/worker/bookings`,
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
      console.error('Bookings error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;
  if (!isLoggedIn || userRole !== 'worker') return null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="worker" unreadNotifications={5} />

      <div className="flex">
        <Sidebar userType="worker" />

        <main className="flex-1 md:ml-64">
          <div className="max-w-5xl mx-auto px-6 py-10">

            {/* HEADER */}
            <div className="mb-10">
              <h1 className="text-3xl font-bold">Bookings</h1>
              <p className="text-muted-foreground text-sm">
                All your assigned jobs
              </p>
            </div>

            {/* LOADING */}
            {loading && (
              <p className="text-muted-foreground">Loading bookings...</p>
            )}

            {/* EMPTY STATE */}
            {!loading && bookings.length === 0 && (
              <div className="text-center py-16 border rounded-xl bg-card">
                <p className="text-lg font-medium">No bookings yet</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Once customers book you, they will appear here
                </p>
              </div>
            )}

            {/* BOOKINGS LIST */}
            <div className="space-y-5">
              {bookings.map((booking) => (
                <div
                  key={booking._id}
                  className="bg-card border rounded-xl p-6 shadow-sm hover:shadow-md transition"
                >
                  {/* TOP */}
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">
                        {booking.serviceId?.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {booking.userId?.name}
                      </p>
                    </div>

                    <span
                      className={`text-xs px-3 py-1 rounded-full font-medium ${
                        booking.status === 'confirmed'
                          ? 'bg-green-100 text-green-700'
                          : booking.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  {/* DETAILS */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(booking.date).toDateString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>
                        {booking.userId?.address || 'N/A'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{booking.time}</span>
                    </div>

                  </div>

                  {/* PRICE */}
                  <div className="pt-4 border-t flex justify-between items-center">
                    <p className="text-lg font-bold text-primary">
                      ₹{booking.totalAmount}
                    </p>

                    {booking.status === 'confirmed' && (
                      <span className="text-xs text-green-600 font-medium">
                        Active Job
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </main>
      </div>

      <BottomNav userType="worker" />
    </div>
  );
}