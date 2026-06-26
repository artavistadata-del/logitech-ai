import { NextResponse } from 'next/server';
import * as XLSX from 'xlsx';
import { salesData } from '@/lib/data';

export async function GET() {
  const worksheetData = salesData.map((r) => ({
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

  // Generate buffer on the server — convert to Uint8Array for NextResponse compatibility
  const rawBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;

  return new NextResponse(rawBuffer, {
    status: 200,
    headers: {
      'Content-Type':
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition':
        'attachment; filename="logitech_sales_dataset.xlsx"',
      'Cache-Control': 'no-store',
    },
  });
}
