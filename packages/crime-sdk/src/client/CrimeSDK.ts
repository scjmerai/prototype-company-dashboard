import { SDKConfig, TrackEventOptions } from '../types/config';
import { AuthManager } from '../auth/AuthManager';
import { customAxiosInstance } from '../lib/axios-instance';

// Import generated API clients
import { getAuthentication } from '../generated/authentication/authentication';
import { getCompanies } from '../generated/companies/companies';
import { getEvents } from '../generated/events/events';

export class CrimeSDK {
  private config: SDKConfig;
  private authManager: AuthManager;

  // Generated API clients
  public readonly auth;
  public readonly companies;
  public readonly events;

  constructor(config: SDKConfig = {}) {
    this.config = {
      baseUrl: 'https://www.thepeach.ai/api/crime-and-configuration',
      debug: false,
      timeout: 10000,
      ...config,
    };

    // Initialize authentication manager
    this.authManager = new AuthManager(this.config);
    this.authManager.initializeApiKeys();

    // Configure axios instance
    customAxiosInstance.defaults.baseURL = this.config.baseUrl;
    customAxiosInstance.defaults.timeout = this.config.timeout;

    if (this.config.headers) {
      Object.assign(customAxiosInstance.defaults.headers.common, this.config.headers);
    }

    // Enable debug logging
    if (this.config.debug) {
      this.enableDebugLogging();
    }

    // Initialize API client modules
    this.auth = getAuthentication();
    this.companies = getCompanies();
    this.events = getEvents();
  }

  /**
   * Track an event with type safety
   */
  async trackEvent<T extends Record<string, any> = any>(
    options: TrackEventOptions & { context?: T }
  ) {
    try {
      const response = await this.events.postEvents({
        endUserId: options.endUserId,
        code: options.code,
        context: options.context || {},
      });

      return response;
    } catch (error) {
      if (this.config.debug) {
        console.error('Error tracking event:', error);
      }
      throw error;
    }
  }

  /**
   * Get Warden OAuth login URL
   */
  getLoginUrl(state?: string): string {
    return this.authManager.getWardenLoginUrl(state);
  }

  /**
   * Set authentication token
   */
  setAuthToken(token: string, expiresAt?: Date): void {
    this.authManager.setTokens({
      accessToken: token,
      expiresAt,
    });
  }

  /**
   * Set API keys for authentication
   */
  setApiKeys(keys: { companyKey?: string; projectKey?: string }): void {
    if (keys.companyKey) {
      this.authManager.setCompanyKey(keys.companyKey);
    }
    if (keys.projectKey) {
      this.authManager.setProjectKey(keys.projectKey);
    }
  }

  /**
   * Clear all authentication data
   */
  logout(): void {
    this.authManager.clearTokens();
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    const token = this.authManager.getAccessToken();
    return token !== null && !this.authManager.isTokenExpired();
  }

  /**
   * Enable debug logging for requests/responses
   */
  private enableDebugLogging(): void {
    customAxiosInstance.interceptors.request.use((config) => {
      console.log('🚀 Crime SDK Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        headers: config.headers,
        data: config.data,
      });
      return config;
    });

    customAxiosInstance.interceptors.response.use(
      (response) => {
        console.log('✅ Crime SDK Response:', {
          status: response.status,
          statusText: response.statusText,
          data: response.data,
        });
        return response;
      },
      (error) => {
        console.error('❌ Crime SDK Error:', {
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data,
          message: error.message,
        });
        return Promise.reject(error);
      }
    );
  }

  /**
   * Update SDK configuration
   */
  updateConfig(newConfig: Partial<SDKConfig>): void {
    this.config = { ...this.config, ...newConfig };

    if (newConfig.baseUrl) {
      customAxiosInstance.defaults.baseURL = newConfig.baseUrl;
    }

    if (newConfig.timeout) {
      customAxiosInstance.defaults.timeout = newConfig.timeout;
    }

    if (newConfig.headers) {
      Object.assign(customAxiosInstance.defaults.headers.common, newConfig.headers);
    }
  }
}