'use client';

import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, TableProperties, Upload, LogOut, BarChart3, Search, X } from 'lucide-react';
import { clearAuth } from '@/lib/auth';
import { useMobileMenu } from './MobileMenuProvider';
import Image from 'next/image';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Sales Records', href: '/sales-records', icon: TableProperties },
  { label: 'Upload Analysis', href: '/upload-analysis', icon: Upload },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isMobileMenuOpen, setIsMobileMenuOpen } = useMobileMenu();

  const handleLogout = () => {
    clearAuth();
    router.push('/');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 md:hidden animate-fade-in"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      <aside 
        className={`sidebar bg-white fixed md:static inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`} 
        style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', width: '260px' }}
      >
        {/* Logo and Close Button */}
        <div className="p-6 pb-2 h-[73px] flex items-center justify-between">
        <Image 
          src="/logitech_logo.svg" 
          alt="Logitech Logo" 
          width={110} 
          height={28} 
          className="w-auto h-6 object-contain"
          priority
        />
        <button 
          className="md:hidden text-slate-400 hover:text-slate-600"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={20} />
        </button>
      </div>

      {/* Store Selector */}
      <div className="px-5 mb-4 mt-2">
        <p className="text-[10px] text-slate-400 font-medium mb-2">My stores</p>
        <button className="w-full flex items-center justify-between bg-white border border-slate-200 rounded-lg p-2 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#2563EB] flex items-center justify-center text-white font-bold text-xs">
              L
            </div>
            <span className="text-sm font-semibold text-slate-700">Logitech Inc</span>
          </div>
          <span className="text-slate-400 text-xs">v</span>
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 overflow-y-auto">
        <p className="px-4 mb-2 mt-4 text-[10px] font-semibold text-slate-400">
          General
        </p>
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <button
              key={href}
              onClick={() => {
                router.push(href);
                setIsMobileMenuOpen(false);
              }}
              className={`sidebar-link w-full text-left ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
              {isActive && (
                <div className="absolute left-0 w-1 h-8 bg-[#2563EB] rounded-r-full" />
              )}
            </button>
          );
        })}
        

      </nav>

      {/* Bottom Profile */}
      <div className="p-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white bg-slate-800">
            BA
          </div>
          <div className="flex-1 text-left">
            <div className="text-xs font-bold text-slate-900">Business Analyst</div>
            <div className="text-[10px] text-slate-500">analyst@logitech.com</div>
          </div>
        </div>
        
        <button onClick={handleLogout} className="sidebar-link w-full text-left text-red-600 hover:bg-red-50 hover:text-red-700">
          <LogOut size={18} />
          <span className="font-semibold">Logout</span>
        </button>
      </div>
    </aside>
    </>
  );
}
