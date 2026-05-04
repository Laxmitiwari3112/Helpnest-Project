'use client';

import Link from 'next/link';
import { TopNav } from '@/components/TopNav';
import { Button } from '@/components/ui/button';
import {
  Search,
  BookOpen,
  Briefcase,
  Zap,
  CheckCircle,
  Clock,
  Shield,
  DollarSign,
  MessageSquare,
} from 'lucide-react';

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-foreground mb-4">How HelpNest Works</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Simple, transparent, and hassle-free way to get your home services done.
          </p>
        </div>

        {/* For Customers */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">For Customers</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                icon: <Search className="w-12 h-12 text-primary" />,
                title: 'Search',
                description: 'Enter the service you need and your location. Browse through verified professionals with ratings and reviews.',
              },
              {
                step: 2,
                icon: <BookOpen className="w-12 h-12 text-primary" />,
                title: 'Choose',
                description: 'Compare profiles, skills, experience, and hourly rates. Read customer reviews to make an informed decision.',
              },
              {
                step: 3,
                icon: <Briefcase className="w-12 h-12 text-primary" />,
                title: 'Book',
                description: 'Select your preferred time slot. Confirm the booking and make upfront payment through our secure system.',
              },
              {
                step: 4,
                icon: <Zap className="w-12 h-12 text-primary" />,
                title: 'Complete',
                description: 'Professional arrives and completes the job. Rate your experience and provide feedback to help others.',
              },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  {item.icon}
                </div>
                <p className="text-xs font-bold text-primary mb-2">STEP {item.step}</p>
                <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* For Professionals */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">For Professionals</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                icon: <Shield className="w-12 h-12 text-primary" />,
                title: 'Sign Up',
                description: 'Create an account and verify your identity. Complete your profile with skills, experience, and hourly rate.',
              },
              {
                step: 2,
                icon: <MessageSquare className="w-12 h-12 text-primary" />,
                title: 'Receive Requests',
                description: 'Get job requests from customers in your area. Review the details and accept jobs that suit your schedule.',
              },
              {
                step: 3,
                icon: <CheckCircle className="w-12 h-12 text-primary" />,
                title: 'Complete Jobs',
                description: 'Complete the work professionally and on time. Keep customers updated through in-app messaging.',
              },
              {
                step: 4,
                icon: <DollarSign className="w-12 h-12 text-primary" />,
                title: 'Earn Money',
                description: 'Get paid directly for completed jobs. Build your rating and reputation for better opportunities.',
              },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  {item.icon}
                </div>
                <p className="text-xs font-bold text-primary mb-2">STEP {item.step}</p>
                <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose HelpNest */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Why Choose HelpNest?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Verified Professionals',
                description: 'All professionals are background-checked and verified for your safety.',
              },
              {
                title: 'Transparent Pricing',
                description: 'No hidden charges. Upfront pricing means you know what you&apos;re paying before booking.',
              },
              {
                title: 'Quality Guarantee',
                description: 'Professional completion of work with customer satisfaction guarantee.',
              },
              {
                title: 'Safe Payments',
                description: 'Secure payment system with buyer and seller protection.',
              },
              {
                title: 'Ratings & Reviews',
                description: 'Make informed decisions based on verified customer reviews and ratings.',
              },
              {
                title: '24/7 Support',
                description: 'Round-the-clock customer support to help you whenever needed.',
              },
            ].map((item, i) => (
              <div key={i}>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Ready to get started?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3">
                Sign Up as Customer
              </Button>
            </Link>
            <Link href="/become-professional">
              <Button variant="outline" className="px-8 py-3">
                Become a Professional
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted-foreground">&copy; 2024 HelpNest. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
