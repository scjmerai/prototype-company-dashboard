export interface SDKConfig {
  /**
   * Base URL for the Crime API
   * @default "https://www.thepeach.ai/api/crime-and-configuration"
   */
  baseUrl?: string;

  /**
   * Authentication configuration
   */
  auth?: {
    /**
     * Warden OAuth configuration
     */
    warden?: {
      clientId: string;
      redirectUri: string;
    };

    /**
     * JWT Bearer token for authenticated requests
     */
    token?: string;

    /**
     * Company API key for server-side operations
     */
    companyKey?: string;

    /**
     * Project key for client-side event tracking
     */
    projectKey?: string;
  };

  /**
   * Enable debug mode for request/response logging
   * @default false
   */
  debug?: boolean;

  /**
   * Request timeout in milliseconds
   * @default 10000
   */
  timeout?: number;

  /**
   * Custom headers to include with all requests
   */
  headers?: Record<string, string>;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: Date;
  tokenType?: string;
}

export interface EventContext {
  [key: string]: any;
}

export interface TrackEventOptions {
  /**
   * End user identifier
   */
  endUserId: string;

  /**
   * Event code/name
   */
  code: string;

  /**
   * Additional event context
   */
  context?: EventContext;
}