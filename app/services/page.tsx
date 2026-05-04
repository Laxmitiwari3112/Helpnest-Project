'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { Button } from '@/components/ui/button';
import {
  Droplet,
  Zap,
  Sparkles,
  Hammer,
  Wrench,
  MoreHorizontal,
  ArrowRight,
} from 'lucide-react';
import { API_BASE_URL } from '@/config/api';

const serviceDetails = [
  {
    id: 'plumbing',
    name: 'Plumbing',
    icon: Droplet,
    description: 'Expert plumbing services for your home',
    subservices: [
      'Leak Repair',
      'Pipe Installation',
      'Tap Repair',
      'Water Tank Cleaning',
      'Drainage Issues',
      'Fixture Installation',
    ],
  },
  {
    id: 'electrical',
    name: 'Electrical',
    icon: Zap,
    description: 'Professional electrical services',
    subservices: [
      'Wiring',
      'Fan Installation',
      'Light Repair',
      'Switch Installation',
      'Appliance Repair',
      'Safety Inspection',
    ],
  },
  {
    id: 'cleaning',
    name: 'Cleaning',
    icon: Sparkles,
    description: 'Professional cleaning services',
    subservices: [
      'Home Cleaning',
      'Office Cleaning',
      'Kitchen Cleaning',
      'Bathroom Cleaning',
      'Carpet Cleaning',
      'Deep Cleaning',
    ],
  },
  {
    id: 'carpentry',
    name: 'Carpentry',
    icon: Hammer,
    description: 'Quality carpentry and woodwork',
    subservices: [
      'Furniture Making',
      'Wood Installation',
      'Door Repair',
      'Cabinet Work',
      'Custom Design',
      'Renovation',
    ],
  },
  {
    id: 'appliance',
    name: 'Appliance Repair',
    icon: Wrench,
    description: 'Appliance repair and maintenance',
    subservices: [
      'Washing Machine Repair',
      'AC Repair',
      'Refrigerator Repair',
      'Microwave Repair',
      'Dishwasher Repair',
      'Maintenance',
    ],
  },
];

export default function ServicesPage() {
  const [servicesData, setServicesData] = useState<any[]>([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/services`);
        const data = await res.json();

        if (data.success) {
          setServicesData(data.data);
        }
      } catch (err) {
        console.error('Services fetch error:', err);
      }
    };

    fetchServices();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-foreground mb-4">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse through our comprehensive range of home services with verified professionals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {serviceDetails.map((service) => {
            const Icon = service.icon;

            // 🔥 Match backend service
            const backendService = servicesData.find(
              (s) =>
                s.category?.toLowerCase() === service.id ||
                s.title?.toLowerCase().includes(service.name.toLowerCase())
            );

            return (
              <div
                key={service.id}
                className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-all group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-12 h-12 text-primary" />
                  <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-2">{service.name}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Popular Services:</h4>
                  <div className="space-y-2">
                    {service.subservices.map((subservice, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{subservice}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/customer/find-workers?service=${
                    backendService?._id || service.id
                  }`}
                >
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Find {service.name}
                  </Button>
                </Link>
              </div>
            );
          })}

          {/* More Services */}
          <div className="bg-card border border-border rounded-lg p-8 flex flex-col items-center justify-center text-center min-h-64">
            <MoreHorizontal className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="text-xl font-bold text-foreground mb-2">More Services</h3>
            <p className="text-muted-foreground mb-6">
              We&apos;re constantly adding new services to help with all your home needs.
            </p>
            <Button variant="outline">Explore All</Button>
          </div>
        </div>

        {/* Why Our Services */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Why Choose Our Services?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Verified Professionals',
                description: 'All service providers are background-checked and verified.',
              },
              {
                title: 'Quality Work',
                description: 'Professional quality work backed by customer satisfaction guarantee.',
              },
              {
                title: 'Fair Pricing',
                description: 'Transparent, upfront pricing with no hidden charges.',
              },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Ready to book a service?</h2>
          <Link href="/signup">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3">
              Sign Up Now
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