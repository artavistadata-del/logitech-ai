'use client';

import { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: ReactNode;
  iconBg: string;
  trend?: { value: string; up: boolean };
  delay?: number;
}

export default function KPICard({ title, value, subtitle, icon, iconBg, trend, delay = 0 }: KPICardProps) {
  return (
    <div
      className="bg-white/95 backdrop-blur-md border border-slate-200 shadow-[0_10px_40px_rgba(0,0,0,0.12)] rounded-3xl p-6 hover:shadow-[0_15px_50px_rgba(0,0,0,0.16)] hover:-translate-y-1 transition-all animate-fade-in flex flex-col justify-center"
      style={{ animationDelay: `${delay}ms`, minHeight: '110px' }}
    >
      <div className="flex items-baseline gap-2 mb-1">
        <p className="text-[26px] font-bold text-slate-800 tracking-tight">{value}</p>
        {trend && (
          <span className="text-[13px] font-bold text-slate-400">
            ({trend.value})
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <div className="text-blue-500 opacity-80 scale-75 origin-left">
          {icon}
        </div>
        <p className="text-[13px] font-semibold text-slate-500">{title}</p>
      </div>
    </div>
  );
}
