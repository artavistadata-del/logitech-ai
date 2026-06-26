'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import { MobileMenuProvider } from './MobileMenuProvider';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace('/');
    } else {
      setChecked(true);
    }
  }, [router]);

  if (!checked) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#F8FAFC' }}>
        <div
          className="w-10 h-10 rounded-full border-4 border-t-transparent animate-spin-smooth"
          style={{ borderColor: '#E5E7EB', borderTopColor: '#00B8FC' }}
        />
      </div>
    );
  }

  return <MobileMenuProvider>{children}</MobileMenuProvider>;
}
