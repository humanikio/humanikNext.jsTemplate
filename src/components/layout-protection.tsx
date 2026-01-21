'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuthContext } from '@zylo/auth-react';
import { ProtectedRoute } from './protected-route';

/**
 * PUBLIC ROUTES - Routes that do NOT require authentication
 *
 * Add routes here to make them publicly accessible.
 * All other routes are protected by default.
 *
 * MATCHING RULES:
 * - Exact match: '/login' matches '/login'
 * - Prefix match: '/login' also matches '/login/reset', '/login/verify'
 * - Root path '/': only matches exactly '/' (no prefix matching)
 *
 * To add a public route:
 * 1. Add the path to this array
 * 2. The route and all sub-routes become public
 */
const PUBLIC_ROUTES = ['/', '/login', '/signup', '/forgot-password'];

/**
 * AUTHENTICATED HOME - Where to redirect authenticated users
 *
 * When an authenticated user visits a public route (like /login),
 * they will be redirected here instead.
 *
 * Change this to customize the post-login destination.
 */
const AUTHENTICATED_HOME = '/home';

interface LayoutProtectionProps {
  children: React.ReactNode;
}

/**
 * Layout Protection wrapper
 *
 * Provides automatic route protection based on authentication state.
 * Uses @zylo/auth-react for auth state management.
 */
export function LayoutProtection({ children }: LayoutProtectionProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading } = useAuthContext();

  // Check if current route is public
  const isPublicRoute = PUBLIC_ROUTES.some((route) => {
    return pathname === route || (route !== '/' && pathname.startsWith(`${route}/`));
  });

  // Redirect authenticated users away from public routes (login, signup)
  useEffect(() => {
    if (isLoading) return;

    // If authenticated and on a public auth route, redirect to home
    if (user && isPublicRoute && pathname !== '/') {
      router.push(AUTHENTICATED_HOME);
    }
  }, [user, isLoading, isPublicRoute, pathname, router]);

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

  // If public route, render without protection
  if (isPublicRoute) {
    // But if authenticated on login/signup, show nothing (will redirect)
    if (user && pathname !== '/') {
      return null;
    }
    return <>{children}</>;
  }

  // Otherwise, wrap with ProtectedRoute
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
