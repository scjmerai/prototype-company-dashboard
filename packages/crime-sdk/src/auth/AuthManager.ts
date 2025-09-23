import { AuthTokens, SDKConfig } from '../types/config';

export class AuthManager {
  private tokens: AuthTokens | null = null;
  private config: SDKConfig;

  constructor(config: SDKConfig) {
    this.config = config;
    this.initializeFromConfig();
  }

  private initializeFromConfig(): void {
    if (this.config.auth?.token) {
      this.tokens = {
        accessToken: this.config.auth.token,
      };
    }
  }

  /**
   * Set authentication tokens
   */
  setTokens(tokens: AuthTokens): void {
    this.tokens = tokens;
    // Store in global for axios interceptor
    (globalThis as any).__CRIME_SDK_AUTH_TOKEN__ = tokens.accessToken;
  }

  /**
   * Get current access token
   */
  getAccessToken(): string | null {
    return this.tokens?.accessToken || null;
  }

  /**
   * Check if tokens are expired
   */
  isTokenExpired(): boolean {
    if (!this.tokens?.expiresAt) {
      return false;
    }
    return new Date() >= this.tokens.expiresAt;
  }

  /**
   * Clear authentication tokens
   */
  clearTokens(): void {
    this.tokens = null;
    delete (globalThis as any).__CRIME_SDK_AUTH_TOKEN__;
  }

  /**
   * Get Warden OAuth login URL
   */
  getWardenLoginUrl(state?: string): string {
    if (!this.config.auth?.warden) {
      throw new Error('Warden configuration not provided');
    }

    const params = new URLSearchParams({
      client_id: this.config.auth.warden.clientId,
      redirect_uri: this.config.auth.warden.redirectUri,
      response_type: 'code',
      scope: 'openid profile email',
    });

    if (state) {
      params.set('state', state);
    }

    return `${this.config.baseUrl || 'https://www.thepeach.ai/api/crime-and-configuration'}/auth/warden/login?${params.toString()}`;
  }

  /**
   * Set company API key
   */
  setCompanyKey(key: string): void {
    (globalThis as any).__CRIME_SDK_COMPANY_KEY__ = key;
  }

  /**
   * Set project key
   */
  setProjectKey(key: string): void {
    (globalThis as any).__CRIME_SDK_PROJECT_KEY__ = key;
  }

  /**
   * Initialize API keys from config
   */
  initializeApiKeys(): void {
    if (this.config.auth?.companyKey) {
      this.setCompanyKey(this.config.auth.companyKey);
    }

    if (this.config.auth?.projectKey) {
      this.setProjectKey(this.config.auth.projectKey);
    }
  }
}