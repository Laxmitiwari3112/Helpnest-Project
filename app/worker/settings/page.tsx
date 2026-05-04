'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Settings, Lock, Bell, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { API_BASE_URL } from '@/config/api';

type User = {
  name: string;
  email: string;
  phone?: string;
  address?: string;
};

export default function WorkerSettingsPage() {
  const router = useRouter();
  const { isLoggedIn, userRole, token, mounted } = useAuth();

  const [user, setUser] = useState<User | null>(null);
  const [notifications, setNotifications] = useState({
    jobs: true,
    messages: true,
    bookings: true,
    earnings: true,
  });

  const [loading, setLoading] = useState(true);

  // ✅ AUTH GUARD
  useEffect(() => {
    if (!mounted) return;

    if (!isLoggedIn || userRole !== 'worker') {
      router.push('/login');
    }
  }, [mounted, isLoggedIn, userRole]);

  // ✅ FETCH USER DATA
  useEffect(() => {
    if (!mounted || !token) return;

    fetchUser();
  }, [mounted, token]);

  const fetchUser = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        console.error(data);
        return;
      }

      setUser(data.data);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ UPDATE USER (basic fields)
  const updateUser = async (field: string, value: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/workers/me`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          [field]: value,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error(data);
        return;
      }

      fetchUser();

    } catch (err) {
      console.error(err);
    }
  };

  if (!mounted || !isLoggedIn || userRole !== 'worker') return null;

  if (loading) {
    return <p className="p-6">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="worker" unreadNotifications={3} />

      <div className="flex">
        <Sidebar userType="worker" />

        <main className="flex-1 md:ml-64">
          <div className="p-6 md:p-8 max-w-4xl">

            <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Settings className="w-8 h-8 text-primary" />
              Settings
            </h1>

            <div className="space-y-6">

              {/* ACCOUNT */}
              <div className="bg-card border rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">Account</h2>

                <div className="space-y-4">

                  <div className="flex justify-between">
                    <div>
                      <p>Email</p>
                      <p className="text-sm text-muted-foreground">{user?.email}</p>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div>
                      <p>Phone</p>
                      <p className="text-sm text-muted-foreground">
                        {user?.phone || 'Not added'}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => {
                        const phone = prompt('Enter phone');
                        if (phone) updateUser('phone', phone);
                      }}
                    >
                      Edit
                    </Button>
                  </div>

                  <div className="flex justify-between">
                    <div>
                      <p>Location</p>
                      <p className="text-sm text-muted-foreground">
                        {user?.address || 'Not added'}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => {
                        const address = prompt('Enter location');
                        if (address) updateUser('address', address);
                      }}
                    >
                      Edit
                    </Button>
                  </div>

                </div>
              </div>

              {/* SECURITY */}
              <div className="bg-card border rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4 flex gap-2 items-center">
                  <Lock className="w-5 h-5 text-primary" />
                  Security
                </h2>

                <p className="text-sm text-muted-foreground">
                  Password change not implemented yet
                </p>
              </div>

              {/* NOTIFICATIONS */}
              <div className="bg-card border rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4 flex gap-2 items-center">
                  <Bell className="w-5 h-5 text-primary" />
                  Notifications
                </h2>

                <div className="space-y-3">

                  {Object.entries(notifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <p className="capitalize">{key}</p>
                      <input
                        type="checkbox"
                        checked={value}
                        onChange={() =>
                          setNotifications({
                            ...notifications,
                            [key]: !value,
                          })
                        }
                      />
                    </div>
                  ))}

                </div>
              </div>

              {/* LANGUAGE */}
              <div className="bg-card border rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4 flex gap-2 items-center">
                  <Globe className="w-5 h-5 text-primary" />
                  Preferences
                </h2>

                <div className="space-y-4">

                  <select className="border px-3 py-2 rounded w-full md:w-1/3">
                    <option>English</option>
                    <option>Hindi</option>
                  </select>

                </div>
              </div>

            </div>
          </div>
        </main>
      </div>

      <BottomNav userType="worker" />
    </div>
  );
}