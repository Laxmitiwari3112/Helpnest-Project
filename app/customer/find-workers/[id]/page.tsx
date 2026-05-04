'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { API_BASE_URL } from '@/config/api';
import { useAuth } from '@/lib/auth-context';

import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

import {
  Star,
  MapPin,
  ChevronLeft,
  CheckCircle,
  Clock,
  Users,
  TrendingUp,
} from 'lucide-react';

export default function WorkerProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { isLoggedIn, userRole } = useAuth();

  const workerId = params?.id;

  const [worker, setWorker] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // AUTH
  useEffect(() => {
    if (!isLoggedIn || userRole !== 'customer') {
      router.push('/login');
    }
  }, [isLoggedIn, userRole]);

  // FETCH
  useEffect(() => {
    if (!workerId) return;

    const fetchWorker = async () => {
      try {
        setLoading(true);

        const res = await fetch(`${API_BASE_URL}/workers/${workerId}`);
        const data = await res.json();

        if (data.success) setWorker(data.data);
        else setWorker(null);

      } catch (err) {
        console.error(err);
        setWorker(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWorker();
  }, [workerId]);

  if (!isLoggedIn || userRole !== 'customer') return null;

  if (loading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  if (!worker) {
    return <div className="p-6 text-red-500 text-center">Worker not found</div>;
  }

  const user = worker.userId;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="customer" unreadNotifications={2} />

      <div className="flex">
        <Sidebar userType="customer" />

        <main className="flex-1 md:ml-64 p-6 max-w-5xl mx-auto w-full">

          {/* BACK */}
          <Link href="/customer/find-workers" className="flex items-center gap-2 mb-6 text-primary">
            <ChevronLeft /> Back
          </Link>

          {/* PROFILE HEADER */}
          <Card className="p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-6">

              {/* IMAGE */}
              <div className="w-28 h-28 rounded-xl overflow-hidden bg-gray-200">
                <img
                  src={user?.avatar || '/placeholder.jpg'}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* INFO */}
              <div className="flex-1">

                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold">{user?.name}</h1>

                  {worker.isVerified && (
                    <span className="flex items-center gap-1 text-green-600 text-sm">
                      <CheckCircle className="w-4 h-4" />
                      Verified
                    </span>
                  )}
                </div>

                <p className="text-muted-foreground">
                  {worker.skills?.[0]}
                </p>

                {/* RATING */}
                <div className="flex items-center gap-2 mt-2">
                  <Star className="text-yellow-400 w-4 h-4" />
                  {worker.rating}
                  <span className="text-sm text-muted-foreground">
                    ({worker.totalReviews} reviews)
                  </span>
                </div>

                {/* LOCATION */}
                <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {user?.address}
                </div>

                {/* STATUS */}
                <div className="flex gap-2 mt-3 flex-wrap">
                  {worker.availability === 'available' && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                      Available Now
                    </span>
                  )}
                </div>

              </div>

              {/* PRICE */}
              <div className="text-right">
                <p className="text-3xl font-bold text-primary">
                  ₹{worker.hourlyRate}
                </p>
                <p className="text-sm text-muted-foreground">/hour</p>

                <Button className="mt-3 bg-green-600 hover:bg-green-700 text-white w-full">
                  Book Now
                </Button>
              </div>

            </div>
          </Card>

          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">

            <Card className="p-4 text-center">
              <Users className="mx-auto mb-1" />
              <p className="font-bold">{worker.totalReviews}</p>
              <p className="text-xs text-muted-foreground">Reviews</p>
            </Card>

            <Card className="p-4 text-center">
              <TrendingUp className="mx-auto mb-1" />
              <p className="font-bold">{worker.completedBookings}</p>
              <p className="text-xs text-muted-foreground">Jobs Done</p>
            </Card>

            <Card className="p-4 text-center">
              <Clock className="mx-auto mb-1" />
              <p className="font-bold">{worker.experience}</p>
              <p className="text-xs text-muted-foreground">Experience</p>
            </Card>

            <Card className="p-4 text-center">
              <Star className="mx-auto mb-1 text-yellow-400" />
              <p className="font-bold">{worker.rating}</p>
              <p className="text-xs text-muted-foreground">Rating</p>
            </Card>

          </div>

          {/* ABOUT */}
          <Card className="p-6 mb-6">
            <h2 className="font-semibold text-lg mb-2">About</h2>
            <p className="text-muted-foreground">{worker.bio}</p>
          </Card>

          {/* SKILLS */}
          <Card className="p-6 mb-6">
            <h2 className="font-semibold text-lg mb-3">Skills</h2>

            <div className="flex flex-wrap gap-2">
              {worker.skills.map((skill: string) => (
                <span
                  key={skill}
                  className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Card>

          {/* CONTACT */}
          <Card className="p-6">
            <h2 className="font-semibold text-lg mb-3">Contact</h2>

            <p className="text-sm text-muted-foreground">
              Phone: {user?.phone}
            </p>
            <p className="text-sm text-muted-foreground">
              Email: {user?.email}
            </p>
          </Card>

        </main>
      </div>

      <BottomNav userType="customer" />
    </div>
  );
}
