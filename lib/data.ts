// Logitech Sales Intelligence Portal — Dummy Dataset
// Simulates 9000 sales transaction records (US Market)

export interface SalesRecord {
  id: number;
  transaction_date: string;
  product_name: string;
  product_category: string;
  quantity_sold: number;
  unit_price: number;
  total_sales: number;
  operating_profit: number;
  region: string;
  sales_channel: string;
}

const PRODUCTS = [
  { name: 'MX Master 3S', category: 'Mouse' },
  { name: 'G502 Hero', category: 'Mouse' },
  { name: 'M720 Triathlon', category: 'Mouse' },
  { name: 'MX Keys Mini', category: 'Keyboard' },
  { name: 'K835 TKL', category: 'Keyboard' },
  { name: 'K380 Multi-Device', category: 'Keyboard' },
  { name: 'Logitech C920 Webcam', category: 'Webcam' },
  { name: 'C922 Pro Webcam', category: 'Webcam' },
  { name: 'G Pro X Headset', category: 'Headset' },
  { name: 'H340 USB Headset', category: 'Headset' },
];

const REGIONS = ['New York', 'Los Angeles', 'Chicago'];
const CHANNELS = ['Retailer', 'Corporate', 'Online Store'];

// Realistic USD retail prices
const UNIT_PRICES: Record<string, number> = {
  'MX Master 3S': 99,
  'G502 Hero': 59,
  'M720 Triathlon': 79,
  'MX Keys Mini': 99,
  'K835 TKL': 59,
  'K380 Multi-Device': 39,
  'Logitech C920 Webcam': 79,
  'C922 Pro Webcam': 99,
  'G Pro X Headset': 129,
  'H340 USB Headset': 39,
};

const MARGIN_RATES: Record<string, number> = {
  Mouse: 0.32,
  Keyboard: 0.28,
  Webcam: 0.25,
  Headset: 0.30,
};

function seededRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

function randomInt(min: number, max: number, seed: number): number {
  return Math.floor(seededRandom(seed) * (max - min + 1)) + min;
}

function generateDate(index: number): string {
  // Spread dates across 2 years: 2023-2024
  const startDate = new Date('2023-01-01');
  const totalDays = 730;
  const dayOffset = Math.floor(seededRandom(index * 7 + 3) * totalDays);
  const date = new Date(startDate.getTime() + dayOffset * 86400000);
  return date.toISOString().split('T')[0];
}

// Generate all records at module level (done once)
const generateRecords = (): SalesRecord[] => {
  const records: SalesRecord[] = [];
  for (let i = 0; i < 9000; i++) {
    const productIdx = randomInt(0, PRODUCTS.length - 1, i * 3 + 1);
    const product = PRODUCTS[productIdx];
    const region = REGIONS[randomInt(0, REGIONS.length - 1, i * 3 + 2)];
    const channel = CHANNELS[randomInt(0, CHANNELS.length - 1, i * 3 + 3)];
    const quantity = randomInt(1, 20, i * 3 + 4);
    const unitPrice = UNIT_PRICES[product.name];
    const totalSales = unitPrice * quantity;
    const marginRate = MARGIN_RATES[product.category];
    const marginVariation = (seededRandom(i * 3 + 5) - 0.5) * 0.05;
    const operatingProfit = Math.round(totalSales * (marginRate + marginVariation));

    records.push({
      id: i + 1,
      transaction_date: generateDate(i),
      product_name: product.name,
      product_category: product.category,
      quantity_sold: quantity,
      unit_price: unitPrice,
      total_sales: totalSales,
      operating_profit: operatingProfit,
      region,
      sales_channel: channel,
    });
  }
  return records;
};

export const salesData: SalesRecord[] = generateRecords();

// Aggregated metrics
export const metrics = {
  totalRevenue: salesData.reduce((s, r) => s + r.total_sales, 0),
  totalTransactions: salesData.length,
  totalUnitsSold: salesData.reduce((s, r) => s + r.quantity_sold, 0),
  totalProfit: salesData.reduce((s, r) => s + r.operating_profit, 0),
  averageProfit: Math.round(
    salesData.reduce((s, r) => s + r.operating_profit, 0) / salesData.length
  ),
};

// Revenue by region
export const revenueByRegion = REGIONS.map((region) => ({
  region,
  revenue: salesData
    .filter((r) => r.region === region)
    .reduce((s, r) => s + r.total_sales, 0),
}));

// Sales by category
export const salesByCategory = ['Mouse', 'Keyboard', 'Webcam', 'Headset'].map((cat) => ({
  category: cat,
  value: salesData
    .filter((r) => r.product_category === cat)
    .reduce((s, r) => s + r.total_sales, 0),
  count: salesData.filter((r) => r.product_category === cat).length,
}));

export const REGION_OPTIONS = ['All Regions', ...REGIONS];
export const CATEGORY_OPTIONS = ['All Categories', 'Mouse', 'Keyboard', 'Webcam', 'Headset'];
export const CHANNEL_OPTIONS = ['All Channels', ...CHANNELS];
