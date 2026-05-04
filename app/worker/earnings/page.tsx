'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';

import {
  TrendingUp,
  DollarSign,
  Calendar,
} from 'lucide-react';

import { API_BASE_URL } from '@/config/api';

export default function EarningsPage() {
  const router = useRouter();
  const { isLoggedIn, userRole, token, mounted } = useAuth();

  const [period, setPeriod] = useState<'week' | 'month' | 'year'>('week');
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // ✅ AUTH
  useEffect(() => {
    if (!mounted) return;

    if (!isLoggedIn || userRole !== 'worker') {
      router.push('/login');
    }
  }, [mounted, isLoggedIn, userRole]);

  // ✅ FETCH BOOKINGS
  useEffect(() => {
    if (!mounted || !token) return;
    fetchBookings();
  }, [mounted, token]);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API_BASE_URL}/bookings/worker/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setBookings(data.data);
      }

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;
  if (!isLoggedIn || userRole !== 'worker') return null;

  // ✅ ONLY COMPLETED BOOKINGS
  const completed = bookings.filter(b => b.status === 'completed');

  const totalEarnings = completed.reduce(
    (sum, b) => sum + (b.totalAmount || 0),
    0
  );

  const totalJobs = completed.length;

  const avgPerJob = totalJobs > 0
    ? Math.round(totalEarnings / totalJobs)
    : 0;

  // ✅ SIMPLE HISTORY (last 5 bookings)
  const history = completed.slice(0, 5);
return (
  <div className="min-h-screen bg-background pb-20 md:pb-0">
    <TopNav userType="worker" unreadNotifications={5} />

    <div className="flex">
      <Sidebar userType="worker" />

      <main className="flex-1 md:ml-64">
        <div className="max-w-6xl mx-auto px-6 py-10">

          {/* HEADER */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-foreground">Earnings</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Track your income and performance
            </p>
          </div>

          {/* PERIOD SELECTOR */}
          <div className="flex gap-3 mb-10">
            {['week', 'month', 'year'].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p as any)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                  period === p
                    ? 'bg-primary text-white shadow'
                    : 'bg-card border hover:bg-muted'
                }`}
              >
                {p.toUpperCase()}
              </button>
            ))}
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

            <div className="bg-card border rounded-xl p-6 shadow-sm">
              <p className="text-sm text-muted-foreground">Total Earnings</p>
              <p className="text-3xl font-bold text-primary mt-2">
                ₹{totalEarnings}
              </p>
            </div>

            <div className="bg-card border rounded-xl p-6 shadow-sm">
              <p className="text-sm text-muted-foreground">Jobs Completed</p>
              <p className="text-3xl font-bold mt-2">
                {totalJobs}
              </p>
            </div>

            <div className="bg-card border rounded-xl p-6 shadow-sm">
              <p className="text-sm text-muted-foreground">Avg per Job</p>
              <p className="text-3xl font-bold mt-2">
                ₹{avgPerJob}
              </p>
            </div>

          </div>

          {/* RECENT EARNINGS */}
          <div className="bg-card border rounded-xl p-6 shadow-sm mb-10">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-foreground">
                Recent Earnings
              </h3>
            </div>

            {history.length === 0 ? (
              <p className="text-muted-foreground text-sm">
                No earnings yet
              </p>
            ) : (
              <div className="space-y-4">
                {history.map((b) => (
                  <div
                    key={b._id}
                    className="flex justify-between items-center border rounded-lg p-4 hover:bg-muted/40 transition"
                  >
                    <div>
                      <p className="font-semibold text-foreground">
                        {b.serviceId?.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(b.date).toDateString()}
                      </p>
                    </div>

                    <p className="font-bold text-primary text-lg">
                      ₹{b.totalAmount}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* BUTTON */}
          <div className="flex justify-end">
            <Button className="px-8 py-3 text-base rounded-lg shadow">
              Withdraw Earnings
            </Button>
          </div>

        </div>
      </main>
    </div>

    <BottomNav userType="worker" />
  </div>
);
}