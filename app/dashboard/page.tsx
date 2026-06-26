'use client';

import { DollarSign, ShoppingCart, Package, TrendingUp, Download } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import KPICard from '@/components/KPICard';
import RevenueBarChart from '@/components/RevenueBarChart';
import CategoryPieChart from '@/components/CategoryPieChart';
import AuthGuard from '@/components/AuthGuard';
import { metrics } from '@/lib/data';
import { formatCurrency, formatNumber } from '@/lib/excel';

export default function DashboardPage() {
  return (
    <AuthGuard>
      <div 
        className="min-h-screen w-full flex"
        style={{ 
          background: 'linear-gradient(180deg, #BCE4FE 0%, #D8EEFE 40%, #F0F8FF 100%)',
          fontFamily: "'Inter', -apple-system, sans-serif" 
        }}
      >
        <Sidebar />
        <div className="main-layout flex-1 overflow-y-auto">
            <Header
              title="Dashboard"
              subtitle="Business intelligence overview · Logitech Sales Portal"
            />
            <main className="p-4 md:p-8 pt-2">
              {/* Promo Banner / Sales Distribution */}
              <div className="w-full bg-gradient-to-r from-[#0047FF] via-[#00B4DB] to-[#0047FF] bg-[length:200%_auto] animate-gradient rounded-3xl p-6 md:p-8 pb-20 md:pb-24 mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-lg shadow-blue-500/20 text-white border border-white/20 relative overflow-hidden gap-4">
                {/* Decorative Pattern overlay */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
                
                <div className="flex flex-col gap-1 relative z-10">
                  <h3 className="text-[22px] font-bold">Sales Distribution</h3>
                  <p className="text-blue-100 text-[13px] font-medium">This is all over Platform Sales Generated</p>
                </div>
                <button className="relative z-10 bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold px-5 py-2 rounded-xl hover:bg-white/20 transition-all shadow-sm text-[13px]">
                  Upgrade Pro
                </button>
              </div>

              {/* KPI Cards overlapping banner */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 -mt-16 md:-mt-20 px-2 md:px-4 mb-10 relative z-20">
              <KPICard
                title="Total Revenue"
                value={formatCurrency(metrics.totalRevenue)}
                subtitle="All US regions combined"
                icon={<DollarSign size={22} color="#00B8FC" />}
                iconBg="linear-gradient(135deg, #EFF9FF, #BAE6FD)"
                trend={{ value: '+12.4%', up: true }}
                delay={0}
              />
              <KPICard
                title="Total Transactions"
                value={formatNumber(metrics.totalTransactions)}
                subtitle="Sales transactions recorded"
                icon={<ShoppingCart size={22} color="#7C3AED" />}
                iconBg="linear-gradient(135deg, #FAF5FF, #EDE9FE)"
                trend={{ value: '+8.2%', up: true }}
                delay={80}
              />
              <KPICard
                title="Products Sold"
                value={formatNumber(metrics.totalUnitsSold)}
                subtitle="Total units across all SKUs"
                icon={<Package size={22} color="#F59E0B" />}
                iconBg="linear-gradient(135deg, #FFFBEB, #FDE68A)"
                trend={{ value: '+5.7%', up: true }}
                delay={160}
              />
              <KPICard
                title="Average Profit"
                value={formatCurrency(metrics.averageProfit)}
                subtitle="Per transaction profit margin (USD)"
                icon={<TrendingUp size={22} color="#22C55E" />}
                iconBg="linear-gradient(135deg, #F0FDF4, #BBF7D0)"
                trend={{ value: '+3.1%', up: true }}
                delay={240}
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-5 mb-8 px-2 md:px-4">
              <div className="xl:col-span-3 w-full overflow-hidden">
                <RevenueBarChart />
              </div>
              <div className="xl:col-span-2 w-full overflow-hidden">
                <CategoryPieChart />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Download Card */}
              <div
                className="card card-hover p-6 animate-fade-in"
                style={{ animationDelay: '400ms' }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="kpi-icon-bg flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #F0FDF4, #BBF7D0)' }}
                  >
                    <Download size={22} style={{ color: '#22C55E' }} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1" style={{ color: '#111827' }}>
                      Download Sales Dataset
                    </h4>
                    <p className="text-sm mb-4" style={{ color: '#6B7280' }}>
                      Download sample Excel file for analysis. Contains all 9,000 transaction records.
                    </p>
                    <a
                      id="dashboard-download-btn"
                      href="/api/download/report.xlsx"
                      className="btn-primary text-sm"
                      style={{ background: '#22C55E', textDecoration: 'none' }}
                    >
                      <Download size={15} />
                      Download .xlsx
                    </a>
                  </div>
                </div>
              </div>

              {/* Summary Card */}
              <div
                className="card p-6 animate-fade-in"
                style={{
                  animationDelay: '450ms',
                  background: 'linear-gradient(135deg, #0B1F33, #0F2D4A)',
                  border: 'none',
                }}
              >
                <h4 className="font-semibold mb-4 text-white">Performance Summary</h4>
                <div className="space-y-3">
                  {[
                    { label: 'Top Region', value: 'New York', sub: 'Highest revenue' },
                    { label: 'Top Product', value: 'MX Master 3S', sub: 'Best selling Mouse' },
                    { label: 'Top Channel', value: 'Online Store', sub: 'Most transactions' },
                  ].map(({ label, value, sub }) => (
                    <div key={label} className="flex items-center justify-between">
                      <span className="text-sm" style={{ color: '#94A3B8' }}>{label}</span>
                      <div className="text-right">
                        <span className="text-sm font-semibold text-white">{value}</span>
                        <p className="text-xs" style={{ color: '#475569' }}>{sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
