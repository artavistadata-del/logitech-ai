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
    { wch: 16 },
    { wch: 24 },
    { wch: 18 },
    { wch: 14 },
    { wch: 14 },
    { wch: 16 },
    { wch: 18 },
    { wch: 16 },
    { wch: 16 },
  ];

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sales Data');

  const rawBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;

  return new NextResponse(rawBuffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': 'attachment; filename="report.xlsx"',
      'Cache-Control': 'no-store',
    },
  });
}
