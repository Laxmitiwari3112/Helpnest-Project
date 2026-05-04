'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Home } from 'lucide-react';
import { API_BASE_URL } from '@/config/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'customer' | 'worker'>('customer'); // UI only
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const { login } = useAuth();

const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setError('');

  if (!email || !password) {
    setError('Please fill in all fields');
    return;
  }

  try {
    setLoading(true);

    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    console.log('LOGIN RESPONSE:', data);

    const token = data?.data?.token; // ✅ FIXED

    if (!res.ok || !token) {
      setError(data.message || 'Login failed');
      return;
    }

    const user = await login(token);

    console.log('USER AFTER LOGIN:', user);

    if (!user) {
      setError('Login failed');
      return;
    }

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
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mb-12 justify-center">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Home className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-foreground">
            Help<span className="text-primary">Nest</span>
          </span>
        </Link>

        {/* Card */}
        <div className="bg-card border border-border rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Login</h1>
          <p className="text-muted-foreground mb-8">Sign in to your HelpNest account</p>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">

            {/* Role (UI only) */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">I am a:</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('customer')}
                  className={`px-4 py-3 rounded-lg border-2 font-medium ${
                    role === 'customer'
                      ? 'border-primary bg-primary bg-opacity-10 text-white'
                      : 'border-border text-foreground hover:border-primary'
                  }`}
                >
                  Customer
                </button>

                <button
                  type="button"
                  onClick={() => setRole('worker')}
                  className={`px-4 py-3 rounded-lg border-2 font-medium ${
                    role === 'worker'
                      ? 'border-primary bg-primary bg-opacity-10 text-white'
                      : 'border-border text-foreground hover:border-primary'
                  }`}
                >
                  Professional
                </button>
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">Email</label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white hover:bg-primary/90 py-3"
            >
              {loading ? 'Logging in...' : 'Login'}
            </Button>

          </form>

          {/* Signup */}
          <p className="text-center text-muted-foreground mt-6">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-primary font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}