'use client';

import Link from 'next/link';
import { TopNav } from '@/components/TopNav';
import { Button } from '@/components/ui/button';
import {
  CheckCircle,
  TrendingUp,
  Users,
  Shield,
  Clock,
  DollarSign,
} from 'lucide-react';

export default function BecomeProfessional() {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-foreground mb-4">Become a HelpNest Professional</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Earn money on your own terms. Join thousands of professionals already making great income with HelpNest.
          </p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-16">
          {[
            { number: '10,000+', label: 'Active Professionals' },
            { number: '₹1000+', label: 'Avg Hourly Rate' },
            { number: '98%', label: 'Customer Satisfaction' },
            { number: '24/7', label: 'Customer Support' },
          ].map((stat, i) => (
            <div key={i} className="bg-card border border-border rounded-lg p-6 text-center">
              <p className="text-3xl font-bold text-primary mb-2">{stat.number}</p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Why Join */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Why Join HelpNest?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: <DollarSign className="w-8 h-8 text-primary" />,
                title: 'Earn More',
                description: 'Set your own rates and earn more than traditional jobs. No commission on the first 10 jobs.',
              },
              {
                icon: <Clock className="w-8 h-8 text-primary" />,
                title: 'Flexible Hours',
                description: 'Work whenever you want. Set your own schedule and control which jobs you accept.',
              },
              {
                icon: <Users className="w-8 h-8 text-primary" />,
                title: 'More Customers',
                description: 'Access a large customer base actively looking for services. Grow your business quickly.',
              },
              {
                icon: <Shield className="w-8 h-8 text-primary" />,
                title: 'Verified & Safe',
                description: 'All customers are verified. Secure payment system protects you at every step.',
              },
              {
                icon: <TrendingUp className="w-8 h-8 text-primary" />,
                title: 'Build Your Brand',
                description: 'Create a professional profile. Build ratings and reputation to get better opportunities.',
              },
              {
                icon: <CheckCircle className="w-8 h-8 text-primary" />,
                title: '24/7 Support',
                description: 'Dedicated support team available round-the-clock to help with any issues.',
              },
            ].map((feature, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                    {feature.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How to Get Started */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">How to Get Started</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Sign Up',
                description: 'Create your account in minutes. Provide basic information and your service details.',
              },
              {
                step: '2',
                title: 'Verify',
                description: 'Complete verification process including background check and ID verification.',
              },
              {
                step: '3',
                title: 'Setup Profile',
                description: 'Add your skills, experience, portfolio, and set your hourly rates.',
              },
              {
                step: '4',
                title: 'Start Earning',
                description: 'Start receiving job requests and build your reputation with positive reviews.',
              },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-lg mb-4 mx-auto">
                  {item.step}
                </div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Requirements</h2>

          <div className="bg-card border border-border rounded-lg p-8 max-w-2xl mx-auto">
            <div className="space-y-4">
              {[
                'Be at least 18 years old',
                'Have valid government ID and proof of address',
                'Have relevant skills and experience in your chosen service category',
                'Pass background verification process',
                'Have a smartphone for communication with customers',
                'Willing to provide quality service and maintain professional conduct',
              ].map((requirement, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{requirement}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Ready to start earning?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join HelpNest and grow your service business today.
          </p>
          <Link href="/signup">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg">
              Register as Professional
            </Button>
          </Link>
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
