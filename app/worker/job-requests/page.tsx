'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { API_BASE_URL } from '@/config/api';

export default function JobRequests() {
  const router = useRouter();
  const { isLoggedIn, userRole, token, mounted } = useAuth();

  const [requests, setRequests] = useState<any[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!mounted) return;
    if (!isLoggedIn || userRole !== 'worker') {
      router.push('/login');
    }
  }, [mounted, isLoggedIn, userRole]);

  useEffect(() => {
    if (!mounted || !token) return;
    fetchRequests();
  }, [mounted, token]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/bookings/worker/job-requests`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) setRequests(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (id: string) => {
    await fetch(`${API_BASE_URL}/bookings/${id}/accept`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchRequests();
  };

  const handleReject = async (id: string) => {
    await fetch(`${API_BASE_URL}/bookings/${id}/reject`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ reason: 'Rejected by worker' }),
    });
    fetchRequests();
  };

  if (!mounted) return null;
  if (!isLoggedIn || userRole !== 'worker') return null;

  const filteredRequests =
    filter === 'all'
      ? requests
      : requests.filter((r) => r.status === filter);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="worker" unreadNotifications={5} />

      <div className="flex">
        <Sidebar userType="worker" />

        <main className="flex-1 md:ml-64">
          <div className="max-w-5xl mx-auto px-4 py-8">

            {/* HEADER */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold">Job Requests</h1>
              <p className="text-muted-foreground text-sm mt-1">
                Manage incoming booking requests
              </p>
            </div>

            {/* TABS */}
            <div className="flex gap-2 mb-8 bg-muted p-1 rounded-lg w-fit">
              {['all', 'pending', 'confirmed', 'cancelled'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab as any)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition ${
                    filter === tab
                      ? 'bg-primary text-white shadow'
                      : 'text-muted-foreground hover:bg-background'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* CONTENT */}
            {loading ? (
              <div className="text-center py-20 text-muted-foreground">
                Loading requests...
              </div>
            ) : filteredRequests.length === 0 ? (
              <div className="text-center py-20 border rounded-xl bg-card">
                <div className="text-5xl mb-4">📭</div>
                <h3 className="text-lg font-semibold mb-2">
                  No requests found
                </h3>
                <p className="text-muted-foreground text-sm">
                  New job requests will appear here when customers book your services.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRequests.map((req) => (
                  <div
                    key={req._id}
                    className="bg-card border rounded-xl p-5 hover:shadow-md transition"
                  >
                    <div className="flex justify-between items-start gap-4">

                      {/* LEFT */}
                      <div>
                        <h3 className="font-semibold text-lg">
                          {req.serviceId?.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {req.userId?.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {req.userId?.address}
                        </p>
                      </div>

                      {/* RIGHT */}
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">
                          ₹{req.totalAmount}
                        </p>

                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full ${
                            req.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-700'
                              : req.status === 'confirmed'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {req.status}
                        </span>
                      </div>
                    </div>

                    {/* ACTIONS */}
                    {req.status === 'pending' && (
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" onClick={() => handleAccept(req._id)}>
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleReject(req._id)}
                        >
                          Reject
                        </Button>
                      </div>
                    )}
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