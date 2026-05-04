'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Star, ClipboardList } from 'lucide-react';
import { API_BASE_URL } from '@/config/api';

export default function ReviewsPage() {
  const router = useRouter();
  const { isLoggedIn, userRole, token } = useAuth();

  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isLoggedIn || userRole !== 'customer') {
      router.push('/login');
    }
  }, [isLoggedIn, userRole]);

  useEffect(() => {
    if (!token) return;
    fetchReviews();
  }, [token]);

  const fetchReviews = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API_BASE_URL}/reviews/my`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setReviews(data.data);
      }

    } catch (err) {
      console.error('Reviews fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 CALCULATED STATS (NOT FAKE)
  const total = reviews.length;
  const avg =
    total > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / total).toFixed(1)
      : 0;

  const positive =
    total > 0
      ? Math.round((reviews.filter(r => r.rating >= 4).length / total) * 100)
      : 0;

  if (!isLoggedIn || userRole !== 'customer') return null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="customer" unreadNotifications={3} />

      <div className="flex">
        <Sidebar userType="customer" />

        <main className="flex-1 md:ml-64">
          <div className="max-w-4xl mx-auto px-4 py-8">

            <h1 className="text-3xl font-bold mb-6">My Reviews</h1>

            {/* 🔥 STATS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-card border rounded-lg p-6 text-center">
                <p className="text-3xl font-bold text-primary">{avg}</p>
                <p className="text-muted-foreground">Average Rating</p>
              </div>

              <div className="bg-card border rounded-lg p-6 text-center">
                <p className="text-3xl font-bold">{total}</p>
                <p className="text-muted-foreground">Total Reviews</p>
              </div>

              <div className="bg-card border rounded-lg p-6 text-center">
                <p className="text-3xl font-bold">{positive}%</p>
                <p className="text-muted-foreground">Positive Reviews</p>
              </div>
            </div>

            {/* 🔄 LOADING */}
            {loading && <p>Loading reviews...</p>}

            {/* ❌ EMPTY STATE */}
            {!loading && reviews.length === 0 && (
              <div className="flex flex-col items-center justify-center text-center mt-20">

                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <ClipboardList className="w-10 h-10 text-primary" />
                </div>

                <h2 className="text-xl font-semibold mb-2">
                  No reviews yet
                </h2>

                <p className="text-muted-foreground max-w-sm">
                  Once you complete bookings and leave feedback, your reviews will appear here.
                </p>
              </div>
            )}

            {/* ✅ REVIEWS */}
            {!loading && reviews.length > 0 && (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div
                    key={review._id}
                    className="bg-card border rounded-lg p-6"
                  >
                    <div className="flex justify-between mb-3">

                      <div>
                        <p className="font-semibold">
                          {review.serviceId?.title || 'Service'}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(review.createdAt).toDateString()}
                        </p>
                      </div>

                      <div className="flex">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>

                    </div>

                    <p className="text-muted-foreground">
                      {review.comment}
                    </p>
                  </div>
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