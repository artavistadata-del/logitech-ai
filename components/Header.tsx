'use client';

import { useState, useRef, useEffect } from 'react';
import { Bell, Search, User, CheckCircle2, Settings, LogOut, Menu } from 'lucide-react';
import { useNotification } from './NotificationProvider';
import { useMobileMenu } from './MobileMenuProvider';
import { useRouter } from 'next/navigation';
import { clearAuth } from '@/lib/auth';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  const router = useRouter();
  const { notifications, unreadCount, markAllAsRead } = useNotification();
  const { setIsMobileMenuOpen } = useMobileMenu();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfile(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className="sticky top-0 z-40 flex items-center justify-between px-4 md:px-8 py-4 bg-transparent relative"
    >
      {/* Breadcrumbs & Title */}
      <div className="flex items-center gap-3 min-w-[200px]">
        <button 
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-500 shadow-sm"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={18} />
        </button>
        <button className="hidden md:flex w-8 h-8 items-center justify-center rounded bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors">
          <span className="text-xl leading-none">‹</span>
        </button>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-slate-400">Pages /</span>
          <span className="font-bold text-slate-800">{title}</span>
        </div>
      </div>
      
      {/* Search Bar */}
      <div className="flex-1 flex justify-center max-w-xl mx-8 hidden md:flex">
        <div className="relative w-full max-w-md">
          <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search items, categories, or more..." 
            className="w-full bg-white border border-slate-200 text-sm rounded-full pl-10 pr-4 py-2.5 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100 transition-all text-slate-700 placeholder:text-slate-400 font-medium shadow-sm"
          />
        </div>
      </div>

      {/* Action Icons */}
      <div className="flex items-center gap-3 justify-end min-w-[200px]">
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => {
              setShowDropdown(!showDropdown);
              if (unreadCount > 0 && !showDropdown) markAllAsRead();
            }}
            className="w-9 h-9 relative rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            )}
          </button>
          
          {/* Notification Dropdown */}
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.12)] border border-slate-200 overflow-hidden z-50">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <h4 className="font-semibold text-slate-800 text-sm">Notifications</h4>
                <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-medium">{notifications.length} New</span>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-slate-400 text-sm">No new notifications</div>
                ) : (
                  notifications.map(notif => (
                    <div key={notif.id} className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors ${!notif.read ? 'bg-blue-50/30' : ''}`}>
                      <div className="flex gap-3 items-start">
                        <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle2 size={16} />
                        </div>
                        <div>
                          <h5 className="font-medium text-slate-800 text-sm">{notif.title}</h5>
                          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{notif.message}</p>
                          <span className="text-[10px] text-slate-400 mt-1.5 block">{notif.time}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
        
        <div className="relative" ref={profileRef}>
          <button 
            onClick={() => setShowProfile(!showProfile)}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-slate-100 text-slate-500 border border-slate-200 overflow-hidden hover:bg-slate-200 transition-colors"
          >
            <User size={16} />
          </button>
          
          {/* Profile Dropdown */}
          {showProfile && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.12)] border border-slate-200 overflow-hidden z-50">
              <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-sm">
                  BA
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">Business Analyst</h4>
                  <p className="text-xs text-slate-500">analyst@logitech.com</p>
                </div>
              </div>
              <div className="p-2">
                <button 
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors"
                >
                  <Settings size={16} />
                  Account Settings
                </button>
                <div className="h-px bg-slate-100 my-1"></div>
                <button 
                  onClick={() => {
                    clearAuth();
                    router.push('/');
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 hover:text-red-700 transition-colors"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
