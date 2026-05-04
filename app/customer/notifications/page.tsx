'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { notifications } from '@/lib/mockData';
import { X } from 'lucide-react';
import { useState } from 'react';

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState(notifications);

  const handleDelete = (id: string) => {
    setNotifs(notifs.filter(n => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="customer"  unreadNotifications={3} />

      <div className="flex">
        <Sidebar userType="customer" />

        <main className="flex-1 md:ml-64">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
              {notifs.length > 0 && (
                <Button variant="outline" size="sm">
                  Mark all as read
                </Button>
              )}
            </div>

            {/* Notifications List */}
            {notifs.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No notifications</p>
              </div>
            ) : (
              <div className="space-y-3">
                {notifs.map((notification) => (
                  <div
                    key={notification.id}
                    className={`border rounded-lg p-4 flex items-start justify-between ${
                      notification.read
                        ? 'bg-card border-border'
                        : 'bg-primary/5 border-primary/20'
                    }`}
                  >
                    <div className="flex-1">
                      <h3 className={`font-semibold ${notification.read ? 'text-muted-foreground' : 'text-foreground'}`}>
                        {notification.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {notification.timestamp}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDelete(notification.id)}
                      className="ml-4 p-1 hover:bg-muted rounded"
                    >
                      <X className="w-4 h-4 text-muted-foreground" />
                    </button>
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
