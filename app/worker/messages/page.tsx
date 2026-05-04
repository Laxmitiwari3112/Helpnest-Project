'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Send, Search } from 'lucide-react';
import { useState } from 'react';

export default function WorkerMessagesPage() {
  const router = useRouter();
  const { isLoggedIn, userRole } = useAuth();
  const [selectedChat, setSelectedChat] = useState(0);

  useEffect(() => {
    if (!isLoggedIn || userRole !== 'professional') {
      router.push('/login');
    }
  }, [isLoggedIn, userRole, router]);

  if (!isLoggedIn || userRole !== 'professional') {
    return null;
  }

  const conversations = [
    { id: 1, name: 'Rahul Sharma', role: 'Customer', lastMessage: 'Can you come tomorrow?', time: '2 mins ago', avatar: 'RS' },
    { id: 2, name: 'Priya Verma', role: 'Customer', lastMessage: 'Thanks for the great work!', time: '1 hour ago', avatar: 'PV' },
    { id: 3, name: 'Amit Singh', role: 'Customer', lastMessage: 'What time will you arrive?', time: '5 hours ago', avatar: 'AS' },
  ];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="worker" unreadNotifications={3} />
      
      <div className="flex">
        <Sidebar userType="worker" />
        
        <main className="flex-1 md:ml-64 flex flex-col md:flex-row md:h-[calc(100vh-4rem)]">
          {/* Conversations List - Instagram Style */}
          <div className="w-full md:w-96 border-r border-gray-200 bg-white flex flex-col">
            {/* Header */}
            <div className="p-4 md:p-6 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-foreground">Messages</h1>
            </div>

            {/* Search */}
            <div className="px-4 md:px-6 py-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search Direct Messages"
                  className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 text-foreground text-sm placeholder-gray-500 focus:outline-none focus:bg-gray-200 transition-colors"
                />
              </div>
            </div>

            {/* Conversations List */}
            <div className="flex-1 overflow-y-auto max-h-[calc(100vh-180px)]">
              {conversations.map((conv, idx) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedChat(idx)}
                  className={`w-full px-4 md:px-6 py-3 transition-all text-left border-l-4 ${
                    selectedChat === idx 
                      ? 'bg-blue-50 border-l-primary shadow-sm' 
                      : 'hover:bg-gray-50 border-l-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative flex-shrink-0">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-primary/40 to-primary/20 flex items-center justify-center text-sm font-bold text-primary ${
                        selectedChat === idx ? 'ring-2 ring-primary' : ''
                      }`}>
                        {conv.avatar}
                      </div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className={`text-sm font-medium text-foreground ${
                          selectedChat === idx ? 'font-bold' : ''
                        }`}>{conv.name}</p>
                        <p className="text-xs text-gray-500 flex-shrink-0">{conv.time}</p>
                      </div>
                      <p className={`text-sm truncate mt-1 ${
                        selectedChat === idx
                          ? 'text-foreground font-medium'
                          : 'text-gray-500'
                      }`}>{conv.lastMessage}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area - Instagram Style */}
          <div className="hidden md:flex flex-1 flex-col bg-white">
            {/* Chat Header */}
            <div className="border-b border-gray-200 p-4 md:p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/40 to-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                    {conversations[selectedChat].avatar}
                  </div>
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">{conversations[selectedChat].name}</h2>
                  <p className="text-xs text-gray-500">Active now</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 flex flex-col justify-end">
              <div className="flex gap-3 items-end">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/40 to-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
                  {conversations[selectedChat].avatar}
                </div>
                <div className="bg-gray-200 rounded-2xl px-4 py-2 max-w-xs">
                  <p className="text-sm text-foreground">Hi, can you help with bathroom fitting?</p>
                  <p className="text-xs text-gray-500 mt-1">10:30 AM</p>
                </div>
              </div>

              <div className="flex gap-3 items-end justify-end">
                <div className="bg-primary rounded-2xl px-4 py-2 max-w-xs">
                  <p className="text-sm text-white">Yes, I can help! What's the scope of work?</p>
                  <p className="text-xs text-white/70 mt-1">10:32 AM</p>
                </div>
              </div>

              <div className="flex gap-3 items-end">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/40 to-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
                  {conversations[selectedChat].avatar}
                </div>
                <div className="bg-gray-200 rounded-2xl px-4 py-2 max-w-xs">
                  <p className="text-sm text-foreground">Complete bathroom renovation. Are you available tomorrow?</p>
                  <p className="text-xs text-gray-500 mt-1">10:35 AM</p>
                </div>
              </div>
            </div>

            {/* Message Input */}
            <div className="border-t border-gray-200 p-4 md:p-6 bg-white">
              <div className="flex gap-2 items-center bg-gray-50 rounded-full px-1 py-1 ring-2 ring-offset-2 ring-primary/20 focus-within:ring-primary/60 transition-all">
                <input
                  type="text"
                  placeholder="Aa"
                  className="flex-1 px-4 py-2.5 rounded-full bg-transparent text-foreground placeholder-gray-400 text-sm focus:outline-none transition-colors"
                />
                <button className="p-2.5 text-primary hover:bg-primary/10 rounded-full hover:opacity-90 transition-all">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      <BottomNav userType="worker" />
    </div>
  );
}
