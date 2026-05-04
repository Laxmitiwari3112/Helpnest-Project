'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import {
  Search,
  Send,
} from 'lucide-react';
import { messages } from '@/lib/mockData';
import { useState } from 'react';

export default function MessagesPage() {
  const router = useRouter();
  const { isLoggedIn, userRole } = useAuth();
  const [selectedChat, setSelectedChat] = useState<string>(messages[0]?.id || '');
  const [messageText, setMessageText] = useState('');

  useEffect(() => {
    if (!isLoggedIn || userRole !== 'customer') {
      router.push('/login');
    }
  }, [isLoggedIn, userRole, router]);

  if (!isLoggedIn || userRole !== 'customer') {
    return null;
  }

  const currentChat = messages.find(m => m.id === selectedChat);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopNav userType="customer"  unreadNotifications={3} />

      <div className="flex">
        <Sidebar userType="customer" />

        <main className="flex-1 md:ml-64">
          <div className="h-[calc(100vh-4rem)] flex">
            {/* Messages List - Instagram Style */}
            <div className="w-full md:w-96 bg-white border-r border-gray-200 flex flex-col">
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
              <div className="flex-1 overflow-y-auto">
                {messages.map((message) => (
                  <button
                    key={message.id}
                    onClick={() => setSelectedChat(message.id)}
                    className={`w-full px-4 md:px-6 py-3 transition-all text-left border-l-4 ${
                      selectedChat === message.id 
                        ? 'bg-blue-50 border-l-primary shadow-sm' 
                        : 'hover:bg-gray-50 border-l-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative flex-shrink-0">
                        <img
                          src={message.senderImage}
                          alt={message.senderName}
                          className={`w-12 h-12 rounded-full object-cover ${
                            selectedChat === message.id ? 'ring-2 ring-primary' : ''
                          }`}
                        />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className={`text-sm font-medium text-foreground ${
                            message.unread ? 'font-bold' : ''
                          }`}>
                            {message.senderName}
                          </p>
                          <p className="text-xs text-gray-500 flex-shrink-0">{message.timestamp}</p>
                        </div>
                        <p className={`text-sm truncate mt-1 ${
                          selectedChat === message.id
                            ? 'text-foreground font-medium'
                            : 'text-gray-500'
                        }`}>
                          {message.lastMessage}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Window - Instagram Style */}
            <div className="hidden md:flex md:flex-1 bg-white flex-col">
              {currentChat ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 md:p-6 border-b border-gray-200 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={messages.find(m => m.id === selectedChat)?.senderImage || ''}
                          alt={messages.find(m => m.id === selectedChat)?.senderName || ''}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {messages.find(m => m.id === selectedChat)?.senderName}
                        </p>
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
                      <img
                        src={messages.find(m => m.id === selectedChat)?.senderImage || ''}
                        alt="avatar"
                        className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="bg-gray-200 rounded-2xl px-4 py-2 max-w-xs">
                        <p className="text-sm text-foreground">Hi, I&apos;m interested in your plumbing service</p>
                        <p className="text-xs text-gray-500 mt-1">2:30 PM</p>
                      </div>
                    </div>
                    <div className="flex gap-3 items-end justify-end">
                      <div className="bg-primary rounded-2xl px-4 py-2 max-w-xs">
                        <p className="text-sm text-white">Yes, I can help! When do you need it?</p>
                        <p className="text-xs text-white/70 mt-1">2:35 PM</p>
                      </div>
                    </div>
                    <div className="flex gap-3 items-end">
                      <img
                        src={messages.find(m => m.id === selectedChat)?.senderImage || ''}
                        alt="avatar"
                        className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="bg-gray-200 rounded-2xl px-4 py-2 max-w-xs">
                        <p className="text-sm text-foreground">Tomorrow at 10 AM would be great</p>
                        <p className="text-xs text-gray-500 mt-1">2:40 PM</p>
                      </div>
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="p-4 md:p-6 border-t border-gray-200 bg-white">
                    <div className="flex gap-2 items-center bg-gray-50 rounded-full px-1 py-1 ring-2 ring-offset-2 ring-primary/20 focus-within:ring-primary/60 transition-all">
                      <input
                        type="text"
                        placeholder="Aa"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        className="flex-1 px-4 py-2.5 rounded-full bg-transparent text-foreground placeholder-gray-400 text-sm focus:outline-none transition-colors"
                      />
                      <button className="p-2.5 text-primary hover:bg-primary/10 rounded-full hover:opacity-90 transition-all">
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-400">Select a chat to start messaging</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      <BottomNav userType="customer" />
    </div>
  );
}
