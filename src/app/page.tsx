'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        router.push('/home');
      } else {
        router.push('/login');
      }
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div role="status" aria-live="polite" className="min-h-screen flex flex-col items-center justify-center gap-4 text-gray-600">
        <div aria-hidden="true" className="animate-spin rounded-full h-12 w-12 border-4 border-green-100 border-b-green-600"></div>
        <p className="text-sm font-medium">Opening Grocify…</p>
      </div>
    );
  }

  return null;
}
