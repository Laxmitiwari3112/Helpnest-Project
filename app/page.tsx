'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { TopNav } from '@/components/TopNav';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import {
  Droplet,
  Zap,
  Sparkles,
  Hammer,
  Wrench,
  MoreHorizontal,
  Star,
  Shield,
  DollarSign,
  Clock,
  Headphones,
  Search,
  ChevronRight,
  AlertCircle,
  BookMarked,
  Briefcase,
} from 'lucide-react';
import { services, workers } from '@/lib/mockData';

const INDIA_CITIES = [
  'Jaipur', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad',
  'Chennai', 'Pune', 'Kolkata', 'Ahmedabad', 'Lucknow'
];

export default function HomePage() {
  const router = useRouter();
  const { isLoggedIn, userRole } = useAuth();
  const [selectedCity, setSelectedCity] = useState('Jaipur');
  const [searchQuery, setSearchQuery] = useState('');

  const handleBookService = () => {
    if (searchQuery.trim()) {
      if (isLoggedIn && userRole === 'customer') {
        router.push(`/customer/find-workers?service=${searchQuery}&city=${selectedCity}`);
      } else {
        router.push('/signup');
      }
    }
  };

  const handleSearchFromHome = () => {
    if (isLoggedIn && userRole === 'customer') {
      router.push('/customer/find-workers');
    } else {
      router.push('/signup');
    }
  };

  const serviceIcons: { [key: string]: React.ReactNode } = {
    'Droplet': <Droplet className="w-12 h-12 text-primary" />,
    'Zap': <Zap className="w-12 h-12 text-primary" />,
    'Sparkles': <Sparkles className="w-12 h-12 text-primary" />,
    'Hammer': <Hammer className="w-12 h-12 text-primary" />,
    'Wrench': <Wrench className="w-12 h-12 text-primary" />,
    'MoreHorizontal': <MoreHorizontal className="w-12 h-12 text-primary" />,
  };

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Your daily help,<br />
              just a <span className="text-primary">tap</span> away.
            </h1>
            <p className="text-base md:text-lg text-muted-foreground mb-8">
              Find trusted local experts by the hour for all your home needs. Fast, reliable and hassle-free.
            </p>

            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by role (e.g. plumber...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-input bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex-1 relative">
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground focus:outline-none focus:border-primary appearance-none cursor-pointer"
                >
                  {INDIA_CITIES.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
              <Button 
                onClick={handleBookService}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 md:px-8 py-3"
              >
                Search
              </Button>
            </div>

            {/* Value Propositions */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex gap-3">
                <Shield className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-sm text-foreground">Verified Professionals</p>
                  <p className="text-xs text-muted-foreground">Background checked</p>
                </div>
              </div>
              <div className="flex gap-3">
                <DollarSign className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-sm text-foreground">Upfront Pricing</p>
                  <p className="text-xs text-muted-foreground">No hidden charges</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">On-time Service</p>
                  <p className="text-sm text-muted-foreground">Punctual & reliable</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Headphones className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">24/7 Support</p>
                  <p className="text-sm text-muted-foreground">We&apos;re here to help</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="hidden lg:block">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Hammer className="w-16 h-16 text-primary" />
                </div>
                <p className="text-primary font-semibold">10,000+ Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-foreground">Popular Services</h2>
          <Link href="/services" className="text-primary hover:underline font-semibold flex items-center gap-2">
            View all services <MoreHorizontal className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all cursor-pointer"
            >
              {serviceIcons[service.icon] || <MoreHorizontal className="w-12 h-12 text-primary" />}
              <p className="font-semibold text-center text-foreground text-sm">{service.name}</p>
              <p className="text-xs text-muted-foreground text-center">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top Rated Professionals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-foreground">Top Rated Professionals</h2>
          <Link href="/search" className="text-primary hover:underline font-semibold flex items-center gap-2">
            View all <MoreHorizontal className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {workers.slice(0, 4).map((worker) => (
            <div key={worker.id} className="rounded-xl overflow-hidden bg-card border border-border hover:shadow-lg transition-all">
              <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden">
                <img
                  src={worker.image}
                  alt={worker.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-foreground">{worker.name}</h3>
                    <p className="text-sm text-muted-foreground">{worker.role}</p>
                  </div>
                  {worker.verified && (
                    <Shield className="w-4 h-4 text-primary flex-shrink-0" />
                  )}
                </div>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold text-foreground">{worker.rating}</span>
                  <span className="text-xs text-muted-foreground">({worker.reviews})</span>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{worker.location}</p>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg font-bold text-primary">₹{worker.hourlyRate}/hr</span>
                  <span className="text-xs text-muted-foreground">Starts at ₹{worker.startingRate}</span>
                </div>
                <div className="flex gap-2 text-xs mb-3">
                  {worker.skills.slice(0, 2).map((skill, i) => (
                    <span key={i} className="bg-primary/10 text-primary px-2 py-1 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs mb-3">
                  {worker.availableNow ? (
                    <span className="text-green-600 font-semibold">Available Now</span>
                  ) : worker.availableIn ? (
                    <span className="text-orange-600 font-semibold">Available in {worker.availableIn}</span>
                  ) : null}
                </div>
                <Link href={`/worker/${worker.id}`}>
                  <Button variant="outline" className="w-full text-primary border-primary hover:bg-primary/10">
                    View Profile
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">How HelpNest Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              icon: <Search className="w-8 h-8 text-primary" />,
              title: '1. Search',
              description: 'Search by service or location',
            },
            {
              icon: <BookMarked className="w-8 h-8 text-primary" />,
              title: '2. Choose',
              description: 'Compare profiles, reviews and pricing',
            },
            {
              icon: <Briefcase className="w-8 h-8 text-primary" />,
              title: '3. Book',
              description: 'Book your preferred time slot',
            },
            {
              icon: <Zap className="w-8 h-8 text-primary" />,
              title: '4. Relax',
              description: 'Our professional gets the job done',
            },
          ].map((step, i) => (
            <div key={i} className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  {step.icon}
                </div>
              </div>
              <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12">
          <div className="flex items-center gap-4 mb-4">
            <Shield className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Book with confidence</h2>
          </div>
          <p className="text-lg text-muted-foreground">
            Verified professionals. Safe payments. 100% satisfaction.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to get things done?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join HelpNest today and experience the easiest way to book trusted home services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => router.push('/signup')}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3"
            >
              Sign Up Now
            </Button>
            <Button 
              onClick={handleBookService}
              variant="outline" 
              className="px-8 py-3"
            >
              Explore Services
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 font-bold mb-4">
                <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-white text-sm">🏠</div>
                <span>HelpNest</span>
              </div>
              <p className="text-sm text-muted-foreground">Making home services simple and reliable.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">For Customers</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/services" className="hover:text-primary">Browse Services</Link></li>
                <li><Link href="/how-it-works" className="hover:text-primary">How It Works</Link></li>
                <li><Link href="/search" className="hover:text-primary">Find Workers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">For Professionals</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/become-professional" className="hover:text-primary">Become a Professional</Link></li>
                <li><Link href="#" className="hover:text-primary">Grow Your Business</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">About Us</Link></li>
                <li><Link href="#" className="hover:text-primary">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 HelpNest. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
