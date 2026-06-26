'use client';

import { useState, useMemo, useCallback } from 'react';
import { Search, ChevronUp, ChevronDown, ChevronsUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { SalesRecord, REGION_OPTIONS, CATEGORY_OPTIONS } from '@/lib/data';
import { formatUSD } from '@/lib/excel';

interface DataTableProps {
  data: SalesRecord[];
}

type SortKey = keyof SalesRecord;
type SortDir = 'asc' | 'desc' | null;

const PAGE_SIZE_OPTIONS = [25, 50, 100];

const COLUMNS: { key: SortKey; label: string; align?: 'right' }[] = [
  { key: 'transaction_date', label: 'Date' },
  { key: 'product_name', label: 'Product' },
  { key: 'product_category', label: 'Category' },
  { key: 'quantity_sold', label: 'Qty', align: 'right' },
  { key: 'unit_price', label: 'Unit Price', align: 'right' },
  { key: 'total_sales', label: 'Total Sales', align: 'right' },
  { key: 'operating_profit', label: 'Profit', align: 'right' },
  { key: 'region', label: 'Region' },
  { key: 'sales_channel', label: 'Channel' },
];

const CATEGORY_COLORS: Record<string, { bg: string; color: string }> = {
  Mouse: { bg: '#EFF9FF', color: '#0077A8' },
  Keyboard: { bg: '#FAF5FF', color: '#7E22CE' },
  Webcam: { bg: '#FFF7ED', color: '#C2410C' },
  Headset: { bg: '#F0FDF4', color: '#15803D' },
};

const CHANNEL_COLORS: Record<string, { bg: string; color: string }> = {
  Retailer: { bg: '#FFF1F2', color: '#BE123C' },
  Corporate: { bg: '#EFF9FF', color: '#0077A8' },
  'Online Store': { bg: '#F0FDF4', color: '#15803D' },
};

export default function DataTable({ data }: DataTableProps) {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('All Regions');
  const [category, setCategory] = useState('All Categories');
  const [sortKey, setSortKey] = useState<SortKey>('transaction_date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);

  const handleSort = useCallback((key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : d === 'desc' ? null : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  }, [sortKey]);

  const filtered = useMemo(() => {
    let rows = data;
    const q = search.toLowerCase().trim();
    if (q) {
      rows = rows.filter(
        (r) =>
          r.product_name.toLowerCase().includes(q) ||
          r.product_category.toLowerCase().includes(q) ||
          r.region.toLowerCase().includes(q) ||
          r.sales_channel.toLowerCase().includes(q) ||
          r.transaction_date.includes(q)
      );
    }
    if (region !== 'All Regions') rows = rows.filter((r) => r.region === region);
    if (category !== 'All Categories') rows = rows.filter((r) => r.product_category === category);

    if (sortDir) {
      rows = [...rows].sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        const cmp = typeof av === 'number' ? (av as number) - (bv as number) : String(av).localeCompare(String(bv));
        return sortDir === 'asc' ? cmp : -cmp;
      });
    }
    return rows;
  }, [data, search, region, category, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const SortIcon = ({ colKey }: { colKey: SortKey }) => {
    if (sortKey !== colKey) return <ChevronsUpDown size={12} style={{ color: '#D1D5DB' }} />;
    if (sortDir === 'asc') return <ChevronUp size={12} style={{ color: '#00B8FC' }} />;
    if (sortDir === 'desc') return <ChevronDown size={12} style={{ color: '#00B8FC' }} />;
    return <ChevronsUpDown size={12} style={{ color: '#D1D5DB' }} />;
  };

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9CA3AF' }} />
          <input
            type="text"
            placeholder="Search products, regions, channels..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="input-field w-full pl-9"
          />
        </div>
        <select
          value={region}
          onChange={(e) => { setRegion(e.target.value); setPage(1); }}
          className="select-field"
        >
          {REGION_OPTIONS.map((r) => <option key={r}>{r}</option>)}
        </select>
        <select
          value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
          className="select-field"
        >
          {CATEGORY_OPTIONS.map((c) => <option key={c}>{c}</option>)}
        </select>
        <div className="ml-auto text-sm" style={{ color: '#6B7280' }}>
          <span className="font-semibold" style={{ color: '#111827' }}>
            {filtered.length.toLocaleString()}
          </span>{' '}
          records found
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                {COLUMNS.map(({ key, label, align }) => (
                  <th
                    key={key}
                    onClick={() => handleSort(key)}
                    className="cursor-pointer select-none group"
                    style={{ textAlign: align || 'left' }}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {label}
                      <SortIcon colKey={key} />
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.map((row) => {
                const catColor = CATEGORY_COLORS[row.product_category] || { bg: '#F3F4F6', color: '#374151' };
                const chanColor = CHANNEL_COLORS[row.sales_channel] || { bg: '#F3F4F6', color: '#374151' };
                return (
                  <tr key={row.id}>
                    <td style={{ color: '#6B7280', fontFamily: 'monospace', fontSize: 12 }}>
                      {row.transaction_date}
                    </td>
                    <td className="font-medium" style={{ color: '#111827' }}>
                      {row.product_name}
                    </td>
                    <td>
                      <span
                        className="badge"
                        style={{ background: catColor.bg, color: catColor.color }}
                      >
                        {row.product_category}
                      </span>
                    </td>
                    <td className="text-right font-medium">{row.quantity_sold}</td>
                    <td className="text-right" style={{ color: '#6B7280' }}>
                      {formatUSD(row.unit_price)}
                    </td>
                    <td className="text-right font-semibold" style={{ color: '#111827' }}>
                      {formatUSD(row.total_sales)}
                    </td>
                    <td className="text-right font-semibold" style={{ color: '#15803D' }}>
                      {formatUSD(row.operating_profit)}
                    </td>
                    <td>
                      <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: '#374151' }}>
                        <span
                          className="w-1.5 h-1.5 rounded-full inline-block"
                          style={{
                            background:
                              row.region === 'New York' ? '#00B8FC' :
                              row.region === 'Los Angeles' ? '#22C55E' : '#F59E0B',
                          }}
                        />
                        {row.region}
                      </span>
                    </td>
                    <td>
                      <span
                        className="badge"
                        style={{ background: chanColor.bg, color: chanColor.color }}
                      >
                        {row.sales_channel}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div
          className="flex items-center justify-between px-5 py-3"
          style={{ borderTop: '1px solid #F3F4F6' }}
        >
          <div className="flex items-center gap-2 text-sm" style={{ color: '#6B7280' }}>
            <span>Rows per page:</span>
            <select
              value={pageSize}
              onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}
              className="select-field py-1 px-2 text-sm"
            >
              {PAGE_SIZE_OPTIONS.map((n) => <option key={n}>{n}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-1 text-sm" style={{ color: '#6B7280' }}>
            <span>
              {((page - 1) * pageSize + 1).toLocaleString()}–{Math.min(page * pageSize, filtered.length).toLocaleString()} of {filtered.length.toLocaleString()}
            </span>
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-lg disabled:opacity-40 hover:bg-gray-100 transition-colors ml-2"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let p: number;
              if (totalPages <= 5) p = i + 1;
              else if (page <= 3) p = i + 1;
              else if (page >= totalPages - 2) p = totalPages - 4 + i;
              else p = page - 2 + i;
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className="w-8 h-8 rounded-lg text-xs font-medium transition-all"
                  style={{
                    background: page === p ? '#00B8FC' : 'transparent',
                    color: page === p ? 'white' : '#6B7280',
                  }}
                >
                  {p}
                </button>
              );
            })}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded-lg disabled:opacity-40 hover:bg-gray-100 transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
