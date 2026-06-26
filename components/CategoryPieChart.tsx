'use client';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { salesByCategory } from '@/lib/data';

const COLORS = ['#00B8FC', '#0077A8', '#004D6E', '#22C55E'];
const RADIAN = Math.PI / 180;

function renderCustomizedLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={700}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div
        className="rounded-xl px-4 py-3 shadow-lg text-sm"
        style={{ background: '#0B1F33', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        <p className="font-semibold text-white mb-1">{d.category}</p>
        <p style={{ color: '#00B8FC' }}>
          Revenue: ${(d.value / 1_000_000).toFixed(2)}M
        </p>
        <p style={{ color: '#94A3B8' }}>
          Transactions: {d.count.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
}

function CustomLegend({ payload }: any) {
  return (
    <div className="flex flex-col gap-2 mt-2">
      {payload.map((entry: any, i: number) => {
        const d = salesByCategory[i];
        const totalValue = salesByCategory.reduce((s, c) => s + c.value, 0);
        const pct = ((d.value / totalValue) * 100).toFixed(1);
        return (
          <div key={i} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ background: entry.color }} />
              <span style={{ color: '#374151' }}>{entry.value}</span>
            </div>
            <span className="font-semibold" style={{ color: '#111827' }}>{pct}%</span>
          </div>
        );
      })}
    </div>
  );
}

export default function CategoryPieChart() {
  const data = salesByCategory.map((d) => ({ ...d, name: d.category }));

  return (
    <div className="card p-6 animate-fade-in" style={{ animationDelay: '300ms' }}>
      <div className="mb-6">
        <h3 className="font-semibold text-base" style={{ color: '#111827' }}>
          Sales by Product Category
        </h3>
        <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>
          Revenue distribution by product type
        </p>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
                labelLine={false}
                label={renderCustomizedLabel}
                dataKey="value"
                strokeWidth={2}
                stroke="white"
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="w-36 flex-shrink-0">
          <CustomLegend
            payload={data.map((d, i) => ({ value: d.category, color: COLORS[i] }))}
          />
          <div className="mt-4 pt-4" style={{ borderTop: '1px solid #F3F4F6' }}>
            <p className="text-xs" style={{ color: '#9CA3AF' }}>Total Revenue</p>
            <p className="text-sm font-bold mt-0.5" style={{ color: '#111827' }}>
              ${(salesByCategory.reduce((s, d) => s + d.value, 0) / 1_000_000).toFixed(1)}M
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
