'use client';

import { Download } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import DataTable from '@/components/DataTable';
import AuthGuard from '@/components/AuthGuard';
import { salesData } from '@/lib/data';

export default function SalesRecordsPage() {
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
            title="Sales Records"
            subtitle="Browse and filter all 9,000 sales transaction records"
          />
          <main className="p-4 md:p-8 pt-4">
            {/* Top bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-semibold" style={{ color: '#111827' }}>
                  Transaction Records
                </h2>
                <p className="text-sm mt-0.5" style={{ color: '#9CA3AF' }}>
                  2023–2024 · All Regions · All Channels
                </p>
              </div>
              <a
                id="sales-download-btn"
                href="/api/download/report.xlsx"
                className="btn-primary"
                style={{ textDecoration: 'none' }}
              >
                <Download size={16} />
                Download Dataset (.xlsx)
              </a>
            </div>

            {/* Info stats bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Total Records', value: '9,000', color: '#00B8FC' },
                { label: 'Regions', value: '3', color: '#7C3AED' },
                { label: 'Product SKUs', value: '10', color: '#F59E0B' },
                { label: 'Sales Channels', value: '3', color: '#22C55E' },
              ].map(({ label, value, color }) => (
                <div
                  key={label}
                  className="card px-4 py-3 flex items-center gap-3"
                >
                  <div
                    className="w-2 h-8 rounded-full flex-shrink-0"
                    style={{ background: color }}
                  />
                  <div>
                    <p className="text-lg font-bold" style={{ color: '#111827' }}>{value}</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>{label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Table */}
            <DataTable data={salesData} />
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
