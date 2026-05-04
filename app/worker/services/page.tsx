'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Settings, Plus, Edit2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { API_BASE_URL } from '@/config/api';

import {
  SERVICE_CATEGORIES,
  ServiceDTO,
  ServiceCategory,
} from '@/types/service';

export default function WorkerServicesPage() {
  const router = useRouter();
  const { isLoggedIn, userRole, token, mounted } = useAuth();

  const [services, setServices] = useState<ServiceDTO[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    price: '',
    description: '',
    category: '' as ServiceCategory | '',
  });

  // ✅ AUTH
  useEffect(() => {
    if (!mounted) return;

    if (!isLoggedIn || userRole !== 'worker') {
      router.push('/login');
    }
  }, [mounted, isLoggedIn, userRole]);

  // ✅ LOAD SERVICES
  useEffect(() => {
    if (!mounted || !token) return;
    fetchServices();
  }, [mounted, token]);

  const fetchServices = async () => {
    try {
      const res = await fetch(
        `${API_BASE_URL}/services/worker/services`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();
      if (data.success) setServices(data.data);
    } catch (err) {
      console.error(err);
    }
  };

const validateForm = () => {
  if (!form.name.trim()) return 'Service name required';

  const price = Number(form.price);
  if (!price || price < 50)
    return 'Price must be at least ₹50';

  if (!form.category) return 'Category required';

  if (!form.description || form.description.length < 15)
    return 'Description must be at least 15 characters';

  return '';
};



  // ✅ CREATE / UPDATE
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');

    try {
      const url = editingId
        ? `${API_BASE_URL}/services/${editingId}`
        : `${API_BASE_URL}/services`;

      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: form.name,
          price: Number(form.price),
          description: form.description,
          category: form.category,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.message || 'Something went wrong');
        return;
      }

      // RESET
      setForm({
        name: '',
        price: '',
        description: '',
        category: '',
      });

      setEditingId(null);
      setShowForm(false);

      fetchServices();
    } catch (err) {
      console.error(err);
      setError('Server error');
    }
  };

  // ✅ DELETE
  const handleDelete = async (id: string) => {
    try {
      await fetch(`${API_BASE_URL}/services/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchServices();
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ EDIT
  const handleEdit = (service: ServiceDTO) => {
    setForm({
      name: service.title,
      price: String(service.price),
      description: service.description,
      category: service.category,
    });

    setEditingId(service._id);
    setShowForm(true);
  };

  if (!mounted) return null;
  if (!isLoggedIn || userRole !== 'worker') return null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="worker" unreadNotifications={3} />

      <div className="flex">
        <Sidebar userType="worker" />

        <main className="flex-1 md:ml-64">
          <div className="p-6 max-w-4xl">

            {/* HEADER */}
            <div className="mb-8 flex justify-between">
              <div>
                <h1 className="text-3xl font-bold flex gap-3 items-center">
                  <Settings className="w-8 h-8 text-primary" />
                  Services
                </h1>
                <p className="text-muted-foreground mt-2">
                  Manage your services
                </p>
              </div>

              <Button onClick={() => setShowForm(!showForm)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Service
              </Button>
            </div>

            {/* FORM */}
            {showForm && (
              <form
                onSubmit={handleSubmit}
                className="bg-card border p-6 rounded mb-6 space-y-4"
              >
                {error && (
                  <p className="text-red-500 text-sm">{error}</p>
                )}

                <input
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Service name"
                  className="w-full border px-3 py-2 rounded"
                />

                <input
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                  }
                  placeholder="Price"
                  type="number"
                  className="w-full border px-3 py-2 rounded"
                />

                {/* 🔥 CATEGORY DROPDOWN */}
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value as ServiceCategory,
                    })
                  }
                  className="w-full border px-3 py-2 rounded"
                >
                  <option value="">Select Category</option>
                  {SERVICE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>

                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description: e.target.value,
                    })
                  }
                  placeholder="Description"
                  className="w-full border px-3 py-2 rounded"
                />

                <div className="flex gap-2">
                  <Button type="submit">
                    {editingId ? 'Update' : 'Save'}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowForm(false);
                      setEditingId(null);
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}

            {/* LIST */}
            {services.length === 0 ? (
              <p className="text-muted-foreground text-center">
                No services added
              </p>
            ) : (
              <div className="space-y-4">
                {services.map((s) => (
                  <div
                    key={s._id}
                    className="bg-card border p-6 rounded flex justify-between"
                  >
                    <div>
                      <h3 className="font-semibold">{s.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {s.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {s.category}
                      </p>
                      <p className="text-primary font-bold mt-2">
                        ₹{s.price}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(s)}>
                        <Edit2 className="w-5 h-5 text-primary" />
                      </button>

                      <button onClick={() => handleDelete(s._id)}>
                        <Trash2 className="w-5 h-5 text-red-600" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      <BottomNav userType="worker" />
    </div>
  );
}