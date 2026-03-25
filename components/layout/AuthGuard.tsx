'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAppSelector } from '@/store/hooks';

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
}

export default function AuthGuard({ children, requireAuth = true }: AuthGuardProps) {
  const user = useAppSelector((state) => state.auth.user);
  const isHydrated = useAppSelector((state) => state.auth.isHydrated);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Wait until auth state is hydrated from localStorage
    if (!isHydrated) return;

    if (requireAuth && !user) {
      // If login is required but user is not logged in -> redirect to login page
      router.push('/login');
    } else if (!requireAuth && user) {
      // If guest pages but user is already logged in -> redirect to home
      router.push('/');
    }
  }, [user, requireAuth, router, isHydrated, pathname]);

  // Avoid Hydration Mismatch and Flickr by waiting for Redux to be fully hydrated
  if (!isHydrated) {
    return null;
  }

  if (requireAuth && !user) return null;
  if (!requireAuth && user) return null;

  return <>{children}</>;
}
