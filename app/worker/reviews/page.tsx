'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Star } from 'lucide-react';
import { reviews } from '@/lib/mockData';
import { workerStats } from '@/lib/mockData';

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="worker"  unreadNotifications={5} />

      <div className="flex">
        <Sidebar userType="worker" />

        <main className="flex-1 md:ml-64">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-foreground mb-8">Reviews & Ratings</h1>

            {/* Rating Summary */}
            <div className="bg-card border border-border rounded-lg p-8 mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground mb-2">OVERALL RATING</p>
                  <p className="text-5xl font-bold text-primary">{workerStats.avgRating}</p>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="text-center">
                      <p className="text-lg font-bold text-foreground mb-1">{rating}</p>
                      <div className="w-8 h-24 bg-muted rounded-full">
                        <div
                          className="w-full bg-yellow-400 rounded-full transition-all"
                          style={{ height: `${(rating / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-card border border-border rounded-lg p-6"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-foreground">{review.reviewerName}</h3>
                      <p className="text-sm text-muted-foreground">{review.date}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'fill-muted text-muted'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-foreground">{review.comment}</p>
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
