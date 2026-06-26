'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { revenueByRegion } from '@/lib/data';

const COLORS = ['#00B8FC', '#0077A8', '#004D6E'];

function formatYAxis(value: number) {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value}`;
}

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    const val = payload[0].value as number;
    return (
      <div
        className="rounded-xl px-4 py-3 shadow-lg text-sm"
        style={{ background: '#0B1F33', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        <p className="font-semibold text-white mb-1">{label}</p>
        <p style={{ color: '#00B8FC' }}>
          Revenue: ${(val / 1_000_000).toFixed(2)}M
        </p>
      </div>
    );
  }
  return null;
}

export default function RevenueBarChart() {
  return (
    <div className="card p-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-base" style={{ color: '#111827' }}>
            Revenue by Region
          </h3>
          <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>
            Sales performance across all regions
          </p>
        </div>
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full"
          style={{ background: '#EFF9FF', color: '#0077A8' }}
        >
          2023–2024
        </span>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          data={revenueByRegion}
          margin={{ top: 4, right: 4, left: 0, bottom: 4 }}
          barSize={48}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
          <XAxis
            dataKey="region"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6B7280', fontSize: 13, fontWeight: 500 }}
          />
          <YAxis
            tickFormatter={formatYAxis}
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#9CA3AF', fontSize: 11 }}
            width={48}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F9FAFB', radius: 6 }} />
          <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
            {revenueByRegion.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
