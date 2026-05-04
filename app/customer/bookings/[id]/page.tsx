'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, DollarSign, Phone, MessageSquare, Star, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function BookingDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { isLoggedIn, userRole } = useAuth();

  useEffect(() => {
    if (!isLoggedIn || userRole !== 'customer') {
      router.push('/login');
    }
  }, [isLoggedIn, userRole, router]);

  if (!isLoggedIn || userRole !== 'customer') {
    return null;
  }

  const booking = {
    id: params.id,
    service: 'Bathroom Fitting',
    professional: {
      name: 'Amit Sharma',
      role: 'Bathroom Expert',
      image: '👨‍🔧',
      rating: 4.8,
      reviews: 128,
      phone: '+91 98765 43210',
    },
    location: 'Vaishali Nagar, Jaipur',
    date: '22 May 2024',
    time: '10:00 AM - 12:00 PM',
    price: '₹450',
    status: 'In Progress',
    description: 'Professional bathroom fitting and installation',
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="customer" />

      <div className="flex">
        <Sidebar userType="customer" />

        <main className="flex-1 md:ml-64">
          <div className="p-4 md:p-8 max-w-2xl">
            <Link href="/customer/bookings" className="flex items-center gap-2 text-primary hover:underline mb-6">
              <ArrowLeft className="w-4 h-4" />
              Back to Bookings
            </Link>

            <div className="bg-card border border-border rounded-lg p-6 md:p-8">
              {/* Booking Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-foreground">{booking.service}</h1>
                  <p className="text-muted-foreground mt-1">{booking.description}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  booking.status === 'In Progress'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {booking.status}
                </span>
              </div>

              {/* Professional Card */}
              <div className="border border-border rounded-lg p-6 mb-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-3xl">
                      {booking.professional.image}
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-foreground">{booking.professional.name}</h2>
                      <p className="text-sm text-muted-foreground">{booking.professional.role}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex gap-0.5">
                          {Array(5).fill(0).map((_, i) => (
                            <span key={i} className="text-xs">★</span>
                          ))}
                        </div>
                        <span className="text-xs font-semibold">{booking.professional.rating}</span>
                        <span className="text-xs text-muted-foreground">({booking.professional.reviews} reviews)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                    <Phone className="w-4 h-4 mr-2" />
                    Call
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Chat
                  </Button>
                </div>
              </div>

              {/* Booking Details */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Date & Time</p>
                    <p className="font-semibold text-foreground">{booking.date} at {booking.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-semibold text-foreground">{booking.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Price</p>
                    <p className="font-semibold text-foreground text-lg">{booking.price}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-border">
                <Button variant="outline" className="flex-1">
                  Cancel Booking
                </Button>
                <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                  Reschedule
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>

      <BottomNav userType="customer" />
    </div>
  );
}
