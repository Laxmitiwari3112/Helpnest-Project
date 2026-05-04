'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Clock, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { API_BASE_URL } from '@/config/api';

export default function WorkerAvailabilityPage() {
  const router = useRouter();
  const { isLoggedIn, userRole, token, mounted } = useAuth();

  const [isOnline, setIsOnline] = useState(true);
  const [schedule, setSchedule] = useState<any[]>([]);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  // ✅ AUTH FIX
  useEffect(() => {
    if (!mounted) return;

    if (!isLoggedIn || userRole !== 'worker') {
      router.push('/login');
    }
  }, [mounted, isLoggedIn, userRole]);

  // ✅ LOAD EXISTING DATA
  useEffect(() => {
    if (!mounted || !token) return;

    fetchAvailability();
  }, [mounted, token]);

  const fetchAvailability = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/workers/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (data.success) {
        const availability = data.data.availability;

        if (availability) {
          setIsOnline(availability.isOnline);

          setSchedule(
            availability.schedule?.length
              ? availability.schedule
              : days.map((d) => ({
                  day: d,
                  start: '09:00',
                  end: '18:00',
                  enabled: true,
                }))
          );
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ HANDLE INPUT CHANGE
  const updateSchedule = (index: number, field: string, value: any) => {
    const updated = [...schedule];
    updated[index][field] = value;
    setSchedule(updated);
  };

  // ✅ SAVE TO BACKEND
  const handleSave = async () => {
    try {
      await fetch(`${API_BASE_URL}/workers/me`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          availability: {
            isOnline,
            schedule,
          },
        }),
      });

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);

    } catch (err) {
      console.error(err);
    }
  };

  if (!mounted) return null;
  if (!isLoggedIn || userRole !== 'worker') return null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="worker" unreadNotifications={3} />

      <div className="flex">
        <Sidebar userType="worker" />

        <main className="flex-1 md:ml-64">
          <div className="p-6 md:p-8 max-w-4xl">

            {/* HEADER */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold flex items-center gap-3">
                <Clock className="w-8 h-8 text-primary" />
                Set Your Availability
              </h1>
              <p className="text-muted-foreground mt-2">
                Let customers know when you're available
              </p>
            </div>

            {/* ONLINE STATUS */}
            <div className="bg-card border rounded-lg p-6 mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="font-semibold">Online Status</h2>
                  <p className="text-sm text-muted-foreground">
                    Accept new jobs or not
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className={isOnline ? 'text-green-600' : 'text-red-600'}>
                    {isOnline ? 'Online' : 'Offline'}
                  </span>

                  <button
                    onClick={() => setIsOnline(!isOnline)}
                    className={`w-14 h-8 rounded-full ${
                      isOnline ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 bg-white rounded-full ${
                        isOnline ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* WORKING HOURS */}
            <div className="bg-card border rounded-lg p-6">
              <h2 className="font-semibold mb-4">Working Hours</h2>

              {loading ? (
                <p>Loading...</p>
              ) : (
                <div className="space-y-4">
                  {schedule.map((day, i) => (
                    <div key={day.day} className="flex justify-between items-center border-b pb-3">
                      <span className="w-24">{day.day}</span>

                      <div className="flex gap-2 items-center">
                        <input
                          type="time"
                          value={day.start}
                          onChange={(e) => updateSchedule(i, 'start', e.target.value)}
                          className="border px-2 py-1 rounded"
                        />

                        <span>to</span>

                        <input
                          type="time"
                          value={day.end}
                          onChange={(e) => updateSchedule(i, 'end', e.target.value)}
                          className="border px-2 py-1 rounded"
                        />

                        <input
                          type="checkbox"
                          checked={day.enabled}
                          onChange={(e) => updateSchedule(i, 'enabled', e.target.checked)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <Button onClick={handleSave} className="mt-6">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>

              {saved && (
                <div className="mt-4 text-green-600">
                  Saved successfully
                </div>
              )}
            </div>

          </div>
        </main>
      </div>

      <BottomNav userType="worker" />
    </div>
  );
}