/**
 * @zylo/sdk-react
 *
 * React SDK for Zylo projects. Provides authentication service and
 * React context provider for auth state management.
 */

// Re-export types from shared
export type {
  // Auth types
  ZyloAppUser,
  ZyloAuthSession,
  SignUpRequest,
  SignUpResponse,
  SignInRequest,
  SignInResponse,
  AuthErrorResponse,
  AuthErrorCode,
  // Config types
  ZyloConfig,
  FeatureKey,
  FeatureConfig,
} from '@zylo/sdk-shared';

export { AUTH_ENDPOINTS } from '@zylo/sdk-shared';

// Provider and context hook
export {
  ZyloProvider,
  useZyloConfig,
  useFeatureEnabled,
  useAuthContext,
  type AuthContextValue,
} from './providers/index.js';

// Auth service (for direct usage without React)
export {
  authService,
  configureAuth,
  AuthServiceError,
  type AuthService,
} from './services/index.js';
