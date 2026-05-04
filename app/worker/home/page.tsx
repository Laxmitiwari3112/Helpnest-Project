'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { API_BASE_URL } from '@/config/api';

export default function WorkerHome() {
  const router = useRouter();
  const { isLoggedIn, userRole, token, mounted, userName } = useAuth();

  const [jobRequests, setJobRequests] = useState<any[]>([]);
  const [activeJobs, setActiveJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!mounted) return;
    if (!isLoggedIn || userRole !== 'worker') {
      router.push('/login');
    }
  }, [mounted, isLoggedIn, userRole]);

  useEffect(() => {
    if (!mounted || !token) return;
    fetchData();
  }, [mounted, token]);

  const fetchData = async () => {
    try {
      setLoading(true);

      const reqRes = await fetch(`${API_BASE_URL}/bookings/worker/job-requests`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const reqData = await reqRes.json();
      if (reqData.success) setJobRequests(reqData.data);

      const jobsRes = await fetch(`${API_BASE_URL}/bookings/worker/bookings`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const jobsData = await jobsRes.json();
      if (jobsData.success) {
        const active = jobsData.data.filter((b: any) => b.status === 'confirmed');
        setActiveJobs(active);
      }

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
    fetchData();
  };

  const handleReject = async (id: string) => {
    await fetch(`${API_BASE_URL}/bookings/${id}/reject`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ reason: 'Rejected' }),
    });
    fetchData();
  };

  if (!mounted || !isLoggedIn || userRole !== 'worker') return null;

  const totalEarnings = activeJobs.reduce(
    (sum, b) => sum + (b.totalAmount || 0),
    0
  );

  const todayJobs = activeJobs.slice(0, 3);
  const priorityRequests = jobRequests.slice(0, 3);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="worker" unreadNotifications={5} />

      <div className="flex">
        <Sidebar userType="worker" />

        <main className="flex-1 md:ml-64 p-6 space-y-8">

          {/* HEADER */}
          <div>
            <h1 className="text-3xl font-bold">
              Welcome back, {userName}
            </h1>
            <p className="text-muted-foreground">
              Track your work, earnings, and requests in real-time
            </p>
          </div>

          {/* TOP STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Earnings', value: `₹${totalEarnings}` },
              { label: 'Active Jobs', value: activeJobs.length },
              { label: 'Requests', value: jobRequests.length },
              { label: 'Today Jobs', value: todayJobs.length },
            ].map((card, i) => (
              <div
                key={i}
                className="bg-card border rounded-xl p-5 shadow-sm hover:shadow-md transition"
              >
                <p className="text-sm text-muted-foreground">
                  {card.label}
                </p>
                <p className="text-2xl font-bold mt-2">
                  {card.value}
                </p>
              </div>
            ))}
          </div>

          {/* MAIN GRID */}
          <div className="grid md:grid-cols-3 gap-6">

            {/* LEFT - JOB REQUESTS */}
            <div className="md:col-span-2 space-y-4">
              <h2 className="text-xl font-bold">Priority Requests</h2>

              {priorityRequests.length === 0 ? (
                <div className="bg-card border p-6 rounded text-center text-muted-foreground">
                  No pending requests
                </div>
              ) : (
                priorityRequests.map((req) => (
                  <div
                    key={req._id}
                    className="bg-card border rounded-xl p-5 flex justify-between items-center hover:shadow-md transition"
                  >
                    <div>
                      <h3 className="font-semibold">
                        {req.serviceId?.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {req.userId?.name}
                      </p>
                      <p className="text-primary font-bold mt-1">
                        ₹{req.totalAmount}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleAccept(req._id)}
                      >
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
                  </div>
                ))
              )}
            </div>

            {/* RIGHT - INSIGHTS */}
            <div className="space-y-6">

              {/* TODAY WORK */}
              <div className="bg-card border rounded-xl p-5">
                <h3 className="font-bold mb-3">Today’s Work</h3>

                {todayJobs.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No jobs scheduled
                  </p>
                ) : (
                  todayJobs.map((job) => (
                    <div key={job._id} className="mb-3">
                      <p className="text-sm font-medium">
                        {job.serviceId?.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {job.time}
                      </p>
                    </div>
                  ))
                )}
              </div>

              {/* QUICK STATUS */}
              <div className="bg-card border rounded-xl p-5">
                <h3 className="font-bold mb-3">Status</h3>

                <div className="flex items-center justify-between">
                  <span className="text-sm">Availability</span>
                  <span className="text-green-600 font-semibold">
                    Online
                  </span>
                </div>

                <p className="text-xs text-muted-foreground mt-2">
                  You are visible to customers
                </p>
              </div>

              {/* QUICK TIP */}
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-5">
                <p className="text-sm font-medium text-primary">
                  Tip
                </p>
                <p className="text-xs mt-1">
                  Accept requests quickly to increase ranking and bookings.
                </p>
              </div>

            </div>
          </div>

        </main>
      </div>

      <BottomNav userType="worker" />
    </div>
  );
}