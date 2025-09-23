// Main SDK export
export { CrimeSDK } from './client/CrimeSDK';

// Authentication
export { AuthManager } from './auth/AuthManager';

// Types
export type {
  SDKConfig,
  AuthTokens,
  EventContext,
  TrackEventOptions,
} from './types/config';

// Generated types (most commonly used)
export type {
  CompanyEvent,
  PostEventsBody,
  PostCompanyEventsBody,
  GetAuthWardenLoginParams,
  GetAuthWardenCallbackParams,
} from './generated/models';

// Generated API clients (for advanced usage)
export { getAuthentication } from './generated/authentication/authentication';
export { getCompanies } from './generated/companies/companies';
export { getEvents } from './generated/events/events';

// Axios instance (for advanced customization)
export { customAxiosInstance } from './lib/axios-instance';

// Default export
import { CrimeSDK } from './client/CrimeSDK';
export default CrimeSDK;