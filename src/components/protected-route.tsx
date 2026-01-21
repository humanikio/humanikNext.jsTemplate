'use client';

/**
 * Protected Route Component
 *
 * Wraps content that requires authentication.
 * Uses @zylo/auth-react for auth state.
 * Redirects to login if user is not authenticated.
 */

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@zylo/auth-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export function ProtectedRoute({ children, redirectTo = '/login' }: ProtectedRouteProps) {
  const router = useRouter();
  const { user, isLoading } = useAuthContext();

  useEffect(() => {
    // Wait for auth to finish loading
    if (isLoading) return;

    // If no user after loading, redirect to login
    if (!user) {
      router.push(redirectTo);
    }
  }, [user, isLoading, router, redirectTo]);

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4" />
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  // Show nothing if not authenticated (will redirect)
  if (!user) {
    return null;
  }

  // Render protected content
  return <>{children}</>;
}
