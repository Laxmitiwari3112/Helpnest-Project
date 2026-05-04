'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Bell, X } from 'lucide-react';

export default function WorkerNotifications() {
  const router = useRouter();
  const { isLoggedIn, userRole } = useAuth();

  useEffect(() => {
    if (!isLoggedIn || userRole !== 'professional') {
      router.push('/login');
    }
  }, [isLoggedIn, userRole, router]);

  if (!isLoggedIn || userRole !== 'professional') {
    return null;
  }

  const notifications = [
    { id: 1, type: 'job_request', title: 'New job request received', description: 'Bathroom Fitting at Vaishali Nagar, Jaipur', time: '2 hours ago', read: false },
    { id: 2, type: 'job_accepted', title: 'Your job has been accepted', description: 'Pipe Leakage Repair - Confirmed for today', time: '5 hours ago', read: false },
    { id: 3, type: 'review', title: 'New review received', description: 'Amit Sharma gave you 5 stars', time: '1 day ago', read: true },
    { id: 4, type: 'payment', title: 'Payment received', description: 'You earned ₹450 for Bathroom Fitting', time: '2 days ago', read: true },
  ];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="worker" unreadNotifications={2} />

      <div className="flex">
        <Sidebar userType="worker" />

        <main className="flex-1 md:ml-64">
          <div className="p-4 md:p-8 max-w-4xl">
            <h1 className="text-3xl font-bold text-foreground mb-8">Notifications</h1>

            <div className="space-y-3">
              {notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-4 border rounded-lg flex items-start justify-between ${
                    notif.read
                      ? 'bg-card border-border'
                      : 'bg-primary/5 border-primary/20'
                  }`}
                >
                  <div className="flex gap-3 flex-1">
                    <Bell className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{notif.title}</h3>
                      <p className="text-sm text-muted-foreground">{notif.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                    </div>
                  </div>
                  <button className="text-muted-foreground hover:text-foreground">
                    <X className="w-4 h-4" />
                  </button>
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
