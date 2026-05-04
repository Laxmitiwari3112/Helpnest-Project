'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { MapPin, Star, Shield, Search } from 'lucide-react';
import Link from 'next/link';
import { API_BASE_URL } from '@/config/api';

export default function FindWorkers() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isLoggedIn, userRole } = useAuth();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('service') || '');
  const [location, setLocation] = useState(searchParams.get('city') || 'Jaipur');

  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);
  const [debouncedLocation, setDebouncedLocation] = useState(location);

  const [workersData, setWorkersData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isLoggedIn || userRole !== 'customer') {
      router.push('/login');
    }
  }, [isLoggedIn, userRole]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
      setDebouncedLocation(location);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery, location]);

  useEffect(() => {
    fetchWorkers();
  }, [debouncedQuery, debouncedLocation]);

  const fetchWorkers = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `${API_BASE_URL}/workers?service=${debouncedQuery}&location=${debouncedLocation}`
      );

      const data = await res.json();

      setWorkersData(data.success ? data.data : []);

    } catch (err) {
      console.error(err);
      setWorkersData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedQuery) params.set('service', debouncedQuery);
    if (debouncedLocation) params.set('city', debouncedLocation);

    router.replace(`?${params.toString()}`);
  }, [debouncedQuery, debouncedLocation]);

  if (!isLoggedIn || userRole !== 'customer') return null;

  console.log('Workers data:', workersData);
  // console.log('Workers data:', workersData);
  
   // Debug log
   
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="customer" unreadNotifications={3} />

      <div className="flex">
        <Sidebar userType="customer" />

        <main className="flex-1 md:ml-64">

          {/* SEARCH */}
          <div className="border-b border-border bg-card sticky top-0 z-40">
            <div className="max-w-6xl mx-auto px-4 py-4">
              <div className="flex flex-col md:flex-row gap-3">

                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search service"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border bg-background"
                  />
                </div>

                <div className="flex-1 relative">
                  <MapPin className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Location"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border bg-background"
                  />
                </div>

              </div>
            </div>
          </div>

          {/* RESULTS */}
          <div className="p-6 max-w-6xl mx-auto">

            <h1 className="text-2xl font-bold mb-6">
              {debouncedQuery
                ? `${debouncedQuery} in ${debouncedLocation}`
                : 'Search for workers'}
            </h1>

            {loading ? (
              <div>Loading...</div>
            ) : workersData.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No workers found
              </div>
            ) : (

              /* 🔥 GRID FIX */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {workersData.map((worker) => (
                  <Link
                    key={worker._id}
                    href={`/customer/find-workers/${worker?._id}`} // ✅ FIXED ID
                  >

                    <div className="bg-card border rounded-2xl p-5 hover:shadow-xl transition-all duration-200 cursor-pointer flex flex-col justify-between h-full">

                      {/* TOP */}
                      <div className="flex gap-4">

                        {/* IMAGE */}
                        <div className="w-16 h-16 rounded-xl bg-gray-200 overflow-hidden flex-shrink-0">
                          <img
                            src={worker.image || '/placeholder.jpg'}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* INFO */}
                        <div className="flex-1">

                          <h3 className="font-semibold text-lg flex items-center gap-2">
                            {worker.userId?.name}
                            {worker.verified && (
                              <Shield className="w-4 h-4 text-primary" />
                            )}
                          </h3>

                          <p className="text-sm text-muted-foreground">
                            {worker.skills?.join(', ')}
                          </p>

                          <div className="flex items-center gap-2 mt-1">
                            <Star className="w-4 h-4 text-yellow-400" />
                            <span className="text-sm">
                              {worker.rating || 4.5}
                            </span>
                          </div>

                        </div>
                      </div>

                      {/* BOTTOM */}
                      <div className="mt-4 flex justify-between items-center">

                        <div className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {worker.userId?.address || debouncedLocation}
                        </div>

                        <div className="text-right">
                          <p className="text-lg font-bold text-primary">
                            ₹{worker.hourlyRate || 200}
                          </p>
                          <p className="text-xs text-muted-foreground">/hour</p>
                        </div>

                      </div>

                    </div>

                  </Link>
                ))}

              </div>
            )}

          </div>

        </main>
      </div>

      <BottomNav userType="customer" />
    </div>
  );
}