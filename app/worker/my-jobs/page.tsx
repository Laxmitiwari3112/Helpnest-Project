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
  Clock,
  MessageSquare,
} from 'lucide-react';

import Link from 'next/link';
import { API_BASE_URL } from '@/config/api';

export default function MyJobsPage() {
  const router = useRouter();
  const { isLoggedIn, userRole, token, mounted } = useAuth();

  const [jobs, setJobs] = useState<any[]>([]);
  const [filter, setFilter] = useState<'all' | 'inProgress' | 'scheduled' | 'completed'>('all');
  const [loading, setLoading] = useState(false);

  // ✅ AUTH GUARD
  useEffect(() => {
    if (!mounted) return;

    if (!isLoggedIn || userRole !== 'worker') {
      router.push('/login');
    }
  }, [mounted, isLoggedIn, userRole]);

  // ✅ FETCH DATA
  useEffect(() => {
    if (!mounted || !token) return;
    fetchJobs();
  }, [mounted, token]);

  const fetchJobs = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API_BASE_URL}/bookings/worker/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setJobs(data.data);
      }

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ FILTER LOGIC (REAL)
  const filteredJobs =
    filter === 'all'
      ? jobs
      : jobs.filter((job) => {
          if (filter === 'inProgress') return job.status === 'confirmed';
          if (filter === 'scheduled') return job.status === 'pending';
          if (filter === 'completed') return job.status === 'completed';
          return true;
        });

  if (!mounted) return null;
  if (!isLoggedIn || userRole !== 'worker') return null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="worker" unreadNotifications={5} />

      <div className="flex">
        <Sidebar userType="worker" />

        <main className="flex-1 md:ml-64">
          <div className="max-w-5xl mx-auto px-4 py-8">

            {/* HEADER */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold">My Jobs</h1>
              <p className="text-muted-foreground text-sm mt-1">
                Track all your active and completed jobs
              </p>
            </div>

            {/* TABS */}
            <div className="flex gap-2 mb-8 bg-muted p-1 rounded-lg w-fit">
              {[
                { value: 'all', label: 'All' },
                { value: 'inProgress', label: 'In Progress' },
                { value: 'scheduled', label: 'Scheduled' },
                { value: 'completed', label: 'Completed' },
              ].map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setFilter(tab.value as any)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition ${
                    filter === tab.value
                      ? 'bg-primary text-white shadow'
                      : 'text-muted-foreground hover:bg-background'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* CONTENT */}
            {loading ? (
              <p>Loading...</p>
            ) : filteredJobs.length === 0 ? (
              <div className="text-center py-20 border rounded-xl bg-card">
                <div className="text-5xl mb-4">🛠️</div>
                <h3 className="text-lg font-semibold mb-2">
                  No jobs found
                </h3>
                <p className="text-muted-foreground text-sm">
                  Jobs you accept will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredJobs.map((job) => (
                  <div
                    key={job._id}
                    className="bg-card border rounded-xl p-5 hover:shadow-md transition"
                  >
                    <div className="flex justify-between gap-4">

                      {/* LEFT */}
                      <div>
                        <h3 className="font-semibold text-lg">
                          {job.serviceId?.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {job.userId?.name}
                        </p>

                        <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(job.date).toDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {job.userId?.address}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {job.time}
                          </span>
                        </div>
                      </div>

                      {/* RIGHT */}
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">
                          ₹{job.totalAmount}
                        </p>

                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full ${
                            job.status === 'confirmed'
                              ? 'bg-blue-100 text-blue-700'
                              : job.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-green-100 text-green-700'
                          }`}
                        >
                          {job.status === 'confirmed'
                            ? 'In Progress'
                            : job.status === 'pending'
                            ? 'Scheduled'
                            : 'Completed'}
                        </span>

                        {job.status === 'confirmed' && (
                          <Link href={`/worker/my-jobs/${job._id}`}>
                            <Button
                              size="sm"
                              variant="outline"
                              className="mt-2"
                            >
                              <MessageSquare className="w-4 h-4 mr-2" />
                              Chat
                            </Button>
                          </Link>
                        )}
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </main>
      </div>

      <BottomNav userType="worker" />
    </div>
  );
}