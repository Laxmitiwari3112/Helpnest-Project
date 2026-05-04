'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { Star, MapPin, Briefcase, Award, Edit2 } from 'lucide-react';
import { API_BASE_URL } from '@/config/api';

export default function WorkerProfilePage() {
  const router = useRouter();
  const { isLoggedIn, userRole, token, mounted } = useAuth();

  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // ✅ AUTH GUARD (DON’T TOUCH YOUR CONTEXT)
  useEffect(() => {
    if (!mounted) return;

    if (!isLoggedIn || userRole !== 'worker') {
      router.push('/login');
    }
  }, [mounted, isLoggedIn, userRole]);

  // ✅ FETCH PROFILE
  useEffect(() => {
    if (!mounted || !token) return;

    fetchProfile();
  }, [mounted, token]);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API_BASE_URL}/workers/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setProfile(data.data);
      } else {
        setProfile(null);
      }

    } catch (err) {
      console.error(err);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  // ✅ SAFE RENDER
  if (!mounted) return null;
  if (!isLoggedIn || userRole !== 'worker') return null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="worker" unreadNotifications={5} />

      <div className="flex">
        <Sidebar userType="worker" />

        <main className="flex-1 md:ml-64">
          <div className="max-w-3xl mx-auto px-4 py-8">

            {/* 🔹 LOADING */}
            {loading && (
              <div className="text-center py-20 text-muted-foreground">
                Loading profile...
              </div>
            )}

            {/* 🔹 NO PROFILE */}
            {!loading && !profile && (
              <div className="text-center py-20">
                <p className="text-muted-foreground mb-4">
                  No worker profile found
                </p>

                <Button
                  onClick={() => router.push('/apply-worker')}
                >
                  Apply as Worker
                </Button>
              </div>
            )}

            {/* 🔹 PROFILE UI */}
            {!loading && profile && (
              <>
                {/* HEADER */}
                <div className="bg-card border rounded-lg p-6 mb-6">
                  <div className="flex justify-between items-center">

                    <div className="flex gap-4 items-center">
                      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-3xl">
                        👤
                      </div>

                      <div>
                        <h1 className="text-2xl font-bold">
                          {profile.userId?.name}
                        </h1>

                        <p className="text-muted-foreground">
                          {profile.skills?.[0] || 'Worker'}
                        </p>

                        <div className="flex items-center gap-2 mt-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          <span>{profile.rating || 0}</span>
                        </div>
                      </div>
                    </div>

                    <Button size="sm">
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>

                  </div>

                  {/* INFO */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-sm">

                    <div>
                      <p className="text-muted-foreground">Location</p>
                      <p className="font-medium flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {profile.userId?.address || 'N/A'}
                      </p>
                    </div>

                    <div>
                      <p className="text-muted-foreground">Experience</p>
                      <p className="font-medium">
                        {profile.experience || 0} yrs
                      </p>
                    </div>

                    <div>
                      <p className="text-muted-foreground">Hourly Rate</p>
                      <p className="font-medium">
                        ₹{profile.hourlyRate || 0}
                      </p>
                    </div>

                    <div>
                      <p className="text-muted-foreground">Reviews</p>
                      <p className="font-medium">
                        {profile.totalReviews || 0}
                      </p>
                    </div>

                  </div>
                </div>

                {/* ABOUT */}
                <div className="bg-card border rounded-lg p-6 mb-6">
                  <h2 className="font-semibold mb-2">About</h2>
                  <p className="text-muted-foreground">
                    {profile.bio || 'No bio added'}
                  </p>
                </div>

                {/* SKILLS */}
                <div className="bg-card border rounded-lg p-6">
                  <h2 className="font-semibold mb-3 flex items-center gap-2">
                    <Briefcase className="w-5 h-5" />
                    Skills
                  </h2>

                  <div className="flex flex-wrap gap-2">
                    {profile.skills?.map((s: string, i: number) => (
                      <span
                        key={i}
                        className="bg-primary/10 text-primary px-3 py-1 rounded text-sm"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}

          </div>
        </main>
      </div>

      <BottomNav userType="worker" />
    </div>
  );
}