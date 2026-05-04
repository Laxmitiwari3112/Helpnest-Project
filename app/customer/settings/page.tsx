'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Settings, Lock, Bell, Globe, LogOut } from 'lucide-react';
import { API_BASE_URL } from '@/config/api';

export default function CustomerSettingsPage() {
  const router = useRouter();
  const { isLoggedIn, userRole, token, logout } = useAuth();

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn || userRole !== 'customer') {
      router.push('/login');
    }
  }, [isLoggedIn, userRole]);

  // 🔥 fetch real user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (data.success) {
          setUser(data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchUser();
  }, [token]);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (!isLoggedIn || userRole !== 'customer') return null;

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="customer" unreadNotifications={3} />
      
      <div className="flex">
        <Sidebar userType="customer" />
        
        <main className="flex-1 md:ml-64">
          <div className="p-6 md:p-8 max-w-4xl">

            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
                <Settings className="w-8 h-8 text-primary" />
                Settings
              </h1>
              <p className="text-muted-foreground mt-2">
                Manage your account preferences and security settings
              </p>
            </div>

            {/* Account Settings */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Account Settings
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <div>
                    <p className="font-medium text-foreground">Email Address</p>
                    <p className="text-sm text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                  <button className="text-primary text-sm font-medium">
                    Change
                  </button>
                </div>

                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <div>
                    <p className="font-medium text-foreground">Phone Number</p>
                    <p className="text-sm text-muted-foreground">
                      {user?.phone || 'Not added'}
                    </p>
                  </div>
                  <button className="text-primary text-sm font-medium">
                    Change
                  </button>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-foreground">Address</p>
                    <p className="text-sm text-muted-foreground">
                      {user?.address || 'Not added'}
                    </p>
                  </div>
                  <button className="text-primary text-sm font-medium">
                    Edit
                  </button>
                </div>

              </div>
            </div>

            {/* Security */}
            <div className="bg-card border border-border rounded-lg p-6 mt-6">
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary" />
                Security
              </h2>

              <div className="flex justify-between items-center">
                <div>
                  <p>Password</p>
                  <p className="text-sm text-muted-foreground">
                    Last changed — unknown
                  </p>
                </div>
                <button className="text-primary text-sm">
                  Change Password
                </button>
              </div>
            </div>

            {/* Notifications (still UI only) */}
            <div className="bg-card border border-border rounded-lg p-6 mt-6">
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" />
                Notifications
              </h2>

              <div className="space-y-4">
                {['Job Updates', 'Messages', 'Marketing Emails', 'Booking Confirmations'].map((notif) => (
                  <div key={notif} className="flex justify-between items-center">
                    <label className="font-medium">{notif}</label>
                    <input type="checkbox" defaultChecked />
                  </div>
                ))}
              </div>
            </div>

            {/* Region */}
            <div className="bg-card border border-border rounded-lg p-6 mt-6">
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                Language & Region
              </h2>

              <select className="px-3 py-2 border rounded-lg">
                <option>English</option>
                <option>Hindi</option>
              </select>
            </div>

            {/* Logout */}
            <div className="mt-6">
              <button
                onClick={handleLogout}
                className="w-full py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>

          </div>
        </main>
      </div>

      <BottomNav userType="customer" />
    </div>
  );
}