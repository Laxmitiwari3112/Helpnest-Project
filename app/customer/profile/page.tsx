'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Edit2 } from 'lucide-react';
import { API_BASE_URL } from '@/config/api';

export default function ProfilePage() {
  const router = useRouter();
  const { isLoggedIn, userRole, token, logout } = useAuth();

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 🔐 Auth guard
  useEffect(() => {
    if (!isLoggedIn || userRole !== 'customer') {
      router.push('/login');
    }
  }, [isLoggedIn, userRole, router]);

  // 📡 Fetch user data
  useEffect(() => {
    const fetchProfile = async () => {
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
        console.error('Profile fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchProfile();
  }, [token]);

  // 🚪 Logout handler
  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (!isLoggedIn || userRole !== 'customer') return null;

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-red-500">Failed to load profile</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="customer" unreadNotifications={3} />

      <div className="flex">
        <Sidebar userType="customer" />

        <main className="flex-1 md:ml-64">
          <div className="max-w-2xl mx-auto md:px-4 sm:px-6 lg:px-8 md:py-8">

            <h1 className="text-3xl font-bold text-foreground mb-8">
              My Profile
            </h1>

            {/* Profile Card */}
            <div className="bg-card border border-border rounded-lg p-8 mb-8">
              <div className="flex items-center justify-between mb-6">

                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground">
                      {user.name}
                    </h2>
                    <p className="text-muted-foreground">
                      {user.role === 'customer' ? 'Customer' : 'Worker'}
                    </p>
                  </div>
                </div>

                <Button
                  size="icon"
                  className="md:px-4 bg-primary text-white flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  <span className="hidden md:inline">Edit</span>
                </Button>
              </div>

              {/* Details */}
              <div className="space-y-4 border-t border-border pt-6">

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium text-foreground">
                      {user.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium text-foreground">
                      {user.phone || 'Not added'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="font-medium text-foreground">
                      {user.address || 'Not added'}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Stats (still mock — backend not built) */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <p className="text-3xl font-bold text-primary mb-2">0</p>
                <p className="text-sm text-muted-foreground">Completed Jobs</p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <p className="text-3xl font-bold text-foreground mb-2">0</p>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">

              <Button variant="outline" className="w-full justify-start px-4 py-3">
                Payment Methods
              </Button>

              <Button variant="outline" className="w-full justify-start px-4 py-3">
                Help & Support
              </Button>

              <Button variant="outline" className="w-full justify-start px-4 py-3">
                Settings
              </Button>

              <Button
                onClick={handleLogout}
                variant="outline"
                className="w-full justify-start px-4 py-3 text-red-600 border-red-600 hover:bg-red-50"
              >
                Logout
              </Button>

            </div>

          </div>
        </main>
      </div>

      <BottomNav userType="customer" />
    </div>
  );
}