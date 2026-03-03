'use client';
import { usePathname } from 'next/navigation';
import { SelectedDateProvider } from '@/context/SelectedDateContext';
import DefaultLayout from '@/layout/DefaultLayout';
import Loader from '@/common/Loader';
import { useState, useEffect } from 'react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '';
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  const isHome = pathname === '/';

  const getTitleForPath = (path: string) => {
    if (path.includes('/A6_Stern')) return 'Projects | A6_stern';
    if (path.includes('/projectx')) return 'Projects | Project X';
    if (path.includes('/projecty')) return 'Projects | Project Y';
    return 'Projects | A6_stern';
  };

  return (
    <SelectedDateProvider>
      {isHome ? (
        children
      ) : (
        <DefaultLayout title={getTitleForPath(pathname)}>
          {children}
        </DefaultLayout>
      )}
    </SelectedDateProvider>
  );
}