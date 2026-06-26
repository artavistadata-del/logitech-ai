import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Logitech Sales Intelligence Portal',
  description: 'Internal analytics platform for Logitech business teams to manage sales reports and automate Excel analysis workflows.',
  keywords: 'Logitech, sales, analytics, business intelligence, dashboard',
};

import { NotificationProvider } from '@/components/NotificationProvider';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="relative min-h-screen bg-[#F4F7FE] overflow-x-hidden">
        <NotificationProvider>
          {children}
        </NotificationProvider>
      </body>
    </html>
  );
}
