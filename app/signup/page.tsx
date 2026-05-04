'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Home } from 'lucide-react';
import { services } from '@/lib/mockData';
import { API_BASE_URL } from '@/config/api';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'customer' | 'worker'>('customer');
  const [selectedService, setSelectedService] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const { login } = useAuth();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (role === 'worker' && !selectedService) {
      setError('Please select a service');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      setLoading(true);

      // 🔥 Register (already returns token)
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          password,
          role: role === 'worker' ? 'worker' : 'customer',
        }),
      });

      const data = await res.json();

      console.log('SIGNUP RESPONSE:', data);

      const token = data?.data?.token;

      if (!res.ok || !token) {
        setError(data.message || 'Signup failed');
        return;
      }

      // ✅ Direct login using token (NO second API call)
      const user = await login(token);

      console.log('USER AFTER SIGNUP:', user);

      if (!user) {
        setError('Signup succeeded but login failed');
        return;
      }

      // ✅ Redirect
      if (user.role === 'customer') {
        router.replace('/customer/home');
      } else {
        router.replace('/worker/home');
      }

    } catch (err) {
      console.error(err);
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">

        <Link href="/" className="flex items-center gap-2 mb-12 justify-center">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Home className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-foreground">
            Help<span className="text-primary">Nest</span>
          </span>
        </Link>

        <div className="bg-card border border-border rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Sign Up</h1>
          <p className="text-muted-foreground mb-8">Create your HelpNest account</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-6">

            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">I am a:</label>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setRole('customer')}
                  className={`px-4 py-3 rounded-lg border-2 font-medium ${
                    role === 'customer'
                      ? 'border-primary bg-primary bg-opacity-10 text-white'
                      : 'border-border text-foreground'
                  }`}>
                  Customer
                </button>

                <button type="button" onClick={() => setRole('worker')}
                  className={`px-4 py-3 rounded-lg border-2 font-medium ${
                    role === 'worker'
                      ? 'border-primary bg-primary bg-opacity-10 text-white'
                      : 'border-border text-foreground'
                  }`}>
                  worker
                </button>
              </div>
            </div>

            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder='Name' />
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' />
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password' />
            <Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder='Confirm Password' />

            {role === 'worker' && (
              <Select value={selectedService} onValueChange={setSelectedService}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose service" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.id} value={service.id}>
                      {service.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? 'Creating...' : 'Create Account'}
            </Button>

          </form>

          <p className="text-center text-muted-foreground mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-primary font-medium hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}