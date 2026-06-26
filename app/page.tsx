'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, LogIn } from 'lucide-react';
import { setAuth, isAuthenticated } from '@/lib/auth';
import Image from 'next/image';

const DEMO_EMAIL = 'analyst@logitech.com';
const DEMO_PASSWORD = 'Logitech2024!';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) router.replace('/dashboard');
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      setAuth();
      router.push('/dashboard');
    } else {
      setError('Invalid email or password. Use demo credentials below.');
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setError('');
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-animated"
      style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}
    >
      <style>{`
        @keyframes floatCircle {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 0.3; }
          50% { transform: translate(-50%, -50%) scale(1.05); opacity: 0.6; }
          100% { transform: translate(-50%, -50%) scale(1); opacity: 0.3; }
        }
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .circle-1 { animation: floatCircle 8s ease-in-out infinite; }
        .circle-2 { animation: floatCircle 12s ease-in-out infinite 1s; }
        .circle-3 { animation: floatCircle 16s ease-in-out infinite 2s; }
        .circle-4 { animation: floatCircle 20s ease-in-out infinite 3s; }
        .bg-animated {
          background: linear-gradient(-45deg, #BCE4FE, #F0F8FF, #D8EEFE, #E0F2FE);
          background-size: 400% 400%;
          animation: gradientMove 15s ease infinite;
        }
      `}</style>

      {/* Concentric Circles Background */}
      <div className="circle-1 absolute top-1/2 left-1/2 w-[600px] h-[600px] border-[1.5px] border-white rounded-full"></div>
      <div className="circle-2 absolute top-1/2 left-1/2 w-[900px] h-[900px] border-[1.5px] border-white rounded-full"></div>
      <div className="circle-3 absolute top-1/2 left-1/2 w-[1200px] h-[1200px] border-[1.5px] border-white rounded-full"></div>
      <div className="circle-4 absolute top-1/2 left-1/2 w-[1500px] h-[1500px] border-[1.5px] border-white rounded-full"></div>

      {/* Top Left Logo */}
      <div className="absolute top-8 left-8 flex items-center gap-2 z-20">
        <Image src="/logitech_logo.svg" alt="Logitech" width={100} height={28} className="w-auto h-6 object-contain drop-shadow-sm" priority />
      </div>

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-[420px] bg-white/95 backdrop-blur-xl rounded-[32px] p-6 sm:p-8 md:p-10 shadow-[0_20px_60px_-15px_rgba(0,100,200,0.15)] border border-white mx-4">
        
        <div className="flex flex-col items-center mb-6 md:mb-8">
          <div className="w-14 h-14 bg-gradient-to-b from-[#FFFFFF] to-[#F8FAFC] rounded-[18px] flex items-center justify-center mb-5 shadow-[0_4px_10px_rgba(0,0,0,0.04)] border border-slate-100">
            <LogIn className="text-slate-800" size={24} strokeWidth={2} />
          </div>
          <h2 className="text-[20px] md:text-[22px] font-bold text-slate-900 mb-2.5 text-center">Sign in with email</h2>
          <p className="text-[12px] md:text-[13px] text-slate-500 text-center leading-relaxed px-2 font-medium">
            Make a new doc to bring your words, data, and teams together. For free
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Email Input */}
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-600 transition-colors">
              <Mail size={18} strokeWidth={2.5} />
            </div>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-none bg-[#F4F6F8] text-[13px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200 transition-all"
              required
            />
          </div>

          {/* Password Input */}
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-600 transition-colors">
              <Lock size={18} strokeWidth={2.5} />
            </div>
            <input 
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full pl-11 pr-11 py-3.5 rounded-2xl border-none bg-[#F4F6F8] text-[13px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200 transition-all"
              required
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showPass ? <EyeOff size={16} strokeWidth={2.5} /> : <Eye size={16} strokeWidth={2.5} />}
            </button>
          </div>

          <div className="flex justify-end pt-0.5 mb-2">
            <a href="#" className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 transition-colors">
              Forgot password?
            </a>
          </div>

          {error && (
            <div className="text-[12px] text-red-500 font-medium bg-red-50/80 p-2.5 rounded-xl text-center">
              {error}
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-[#1C1F26] hover:bg-black text-white font-semibold py-3.5 mt-2 rounded-2xl text-[14px] transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Getting Started...
              </>
            ) : (
              'Get Started'
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 py-4">
            <div className="flex-1 border-t border-dashed border-slate-200"></div>
            <span className="text-[10px] font-semibold text-slate-400">Or sign in with</span>
            <div className="flex-1 border-t border-dashed border-slate-200"></div>
          </div>

          {/* Demo Credentials (Alternative to Social Login) */}
          <div className="flex gap-2 justify-center">
             <div
               className="flex-1 flex flex-col items-center justify-center gap-1 rounded-2xl py-3 px-2 cursor-pointer hover:bg-slate-50 transition-colors border border-slate-100 bg-white shadow-sm"
               onClick={fillDemo}
             >
               <span className="text-[12px] font-bold text-slate-700">Demo Mode</span>
               <span className="text-[9px] font-medium text-slate-400">Auto-fill credentials</span>
             </div>
          </div>

        </form>
      </div>
    </div>
  );
}
