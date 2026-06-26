import * as XLSX from 'xlsx';
import { SalesRecord } from './data';

export function exportToExcel(data: SalesRecord[], filename = 'logitech_sales_dataset.xlsx') {
  const worksheetData = data.map((r) => ({
    transaction_date: r.transaction_date,
    product_name: r.product_name,
    product_category: r.product_category,
    quantity_sold: r.quantity_sold,
    unit_price: r.unit_price,
    total_sales: r.total_sales,
    operating_profit: r.operating_profit,
    region: r.region,
    sales_channel: r.sales_channel,
  }));

  const worksheet = XLSX.utils.json_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();

  // Column widths
  worksheet['!cols'] = [
    { wch: 16 }, // transaction_date
    { wch: 24 }, // product_name
    { wch: 18 }, // product_category
    { wch: 14 }, // quantity_sold
    { wch: 14 }, // unit_price
    { wch: 16 }, // total_sales
    { wch: 18 }, // operating_profit
    { wch: 16 }, // region
    { wch: 16 }, // sales_channel
  ];

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sales Data');

  // Use base64 data URI — most reliable cross-browser download with correct filename
  const base64 = XLSX.write(workbook, { bookType: 'xlsx', type: 'base64' });
  const dataUri =
    'data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,' + base64;

  const link = document.createElement('a');
  link.setAttribute('href', dataUri);
  link.setAttribute('download', filename);
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    document.body.removeChild(link);
  }, 100);
}

export function formatCurrency(value: number): string {
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(1)}B`;
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}M`;
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(1)}K`;
  }
  return `$${value.toLocaleString('en-US')}`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString('en-US');
}

export function formatUSD(value: number): string {
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
