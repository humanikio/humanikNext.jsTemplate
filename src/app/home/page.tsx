'use client';

import { useState } from 'react';
import { useAuth, apiClient } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface HelloResponse {
  message: string;
  user: {
    id: string;
    email: string;
  };
  projectId: string;
  timestamp: string;
}

export default function HomePage() {
  const router = useRouter();
  const { user, signOut, loading } = useAuth();
  const [helloResponse, setHelloResponse] = useState<HelloResponse | null>(null);
  const [helloError, setHelloError] = useState<string | null>(null);
  const [isCallingApi, setIsCallingApi] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
  };

  const handleHelloWorld = async () => {
    setIsCallingApi(true);
    setHelloError(null);
    setHelloResponse(null);

    try {
      // apiClient spreads the response, so result.data contains the backend's data field directly
      const result = await apiClient.post<HelloResponse>('/api/v1/hello');
      console.log('[HomePage] Hello response:', result);

      if (result.success && result.data) {
        // result.data is the HelloResponse directly (message, user, projectId, timestamp)
        setHelloResponse(result.data);
      } else {
        setHelloError(result.error || 'Failed to call API');
      }
    } catch (err) {
      setHelloError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setIsCallingApi(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl">Welcome</CardTitle>
          <CardDescription>
            You are signed in as {user?.email ?? 'User'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Hello World API Button */}
          <div className="space-y-2">
            <Button
              onClick={handleHelloWorld}
              className="w-full"
              disabled={isCallingApi}
            >
              {isCallingApi ? 'Calling API...' : 'Call Hello World API'}
            </Button>

            {/* API Response */}
            {helloResponse && (
              <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                <p className="text-sm font-medium text-green-800 dark:text-green-200">
                  {helloResponse.message}
                </p>
                <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                  User: {helloResponse.user.email}
                </p>
                <p className="text-xs text-green-600 dark:text-green-400">
                  Project: {helloResponse.projectId}
                </p>
              </div>
            )}

            {/* API Error */}
            {helloError && (
              <div className="p-3 bg-red-50 dark:bg-red-950 rounded-lg border border-red-200 dark:border-red-800">
                <p className="text-sm text-red-800 dark:text-red-200">
                  Error: {helloError}
                </p>
              </div>
            )}
          </div>

          {/* Sign Out Button */}
          <Button
            onClick={handleSignOut}
            variant="outline"
            className="w-full"
            disabled={loading}
          >
            {loading ? 'Signing out...' : 'Sign out'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
