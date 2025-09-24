import axios from 'axios';
import type {
  AttributionAnalytics,
  EndUsersListResponse,
  EndUserDetails,
  MockDataConfig,
  TimeRange,
  GroupBy,
  ConversionEvent,
  CompanyEventsListResponse,
  EventType,
  UserActivityMetrics
} from './types.js';

class CrimeApiClient {
  private baseUrl: string;
  private apiKey: string;
  private companyId: string;

  constructor(config: MockDataConfig) {
    this.baseUrl = config.baseUrl || '/api/crime-and-configuration';
    this.apiKey = config.apiKey || '';
    this.companyId = config.companyId || '';
  }

  private async makeRequest<T>(endpoint: string, params?: Record<string, any>): Promise<T> {
    const response = await axios.get(`${this.baseUrl}${endpoint}`, {
      headers: {
        'X-API-Key': this.apiKey,
        'Content-Type': 'application/json',
      },
      params,
    });
    return response.data;
  }

  async getAttributionAnalytics(
    timeRange: TimeRange = '30d',
    groupBy: GroupBy = 'network',
    conversionEvent: ConversionEvent = 'PURCHASE_COMPLETED'
  ): Promise<AttributionAnalytics> {
    const params = {
      groupBy,
      conversionEvent,
      start: this.getDateFromRange(timeRange),
      end: new Date().toISOString(),
    };

    return this.makeRequest<AttributionAnalytics>(
      `/companies/${this.companyId}/analytics/attribution`,
      params
    );
  }

  async getEndUsers(params: {
    limit?: number;
    offset?: number;
    sort?: string;
    lastActive?: string;
    platform?: string;
    behavior?: string;
    hasEvents?: boolean;
  } = {}): Promise<EndUsersListResponse> {
    const response = await this.makeRequest<{items: any[], links: any}>(
      `/companies/${this.companyId}/endusers`,
      params
    );

    // Return API response in original format that dashboard expects
    return {
      items: response.items,
      links: response.links
    } as any;
  }

  async getEndUserDetails(userId: string): Promise<EndUserDetails> {
    return this.makeRequest<EndUserDetails>(
      `/companies/${this.companyId}/endusers/${userId}`
    );
  }

  async searchEndUsers(query: string, params: {
    limit?: number;
    offset?: number;
  } = {}): Promise<EndUsersListResponse> {
    const response = await this.makeRequest<{items: any[], links: any}>(
      `/companies/${this.companyId}/endusers/search`,
      { q: query, ...params }
    );

    // Return API response in original format that dashboard expects
    return {
      items: response.items,
      links: response.links
    } as any;
  }

  async getCompanyEvents(params: {
    limit?: number;
    offset?: number;
    type?: EventType;
    code?: string;
  } = {}): Promise<CompanyEventsListResponse> {
    const response = await this.makeRequest<{events: any[], links: any}>(
      `/companies/${this.companyId}/events`,
      params
    );

    // Return API response in format that dashboard expects
    return {
      items: response.events,
      links: response.links
    } as any;
  }

  async getUserActivityMetrics(): Promise<UserActivityMetrics> {
    return this.makeRequest<UserActivityMetrics>(
      `/companies/${this.companyId}/endusers/metrics`
    );
  }

  async getEndUserEvents(enduserId: string, params?: { limit?: number; offset?: number }) {
    return this.makeRequest(
      `/companies/${this.companyId}/endusers/${enduserId}/events`,
      params
    );
  }

  private getDateFromRange(range: TimeRange): string {
    const now = new Date();
    const days = {
      '7d': 7,
      '30d': 30,
      '90d': 90,
      '1y': 365,
    };

    const startDate = new Date(now.getTime() - days[range] * 24 * 60 * 60 * 1000);
    return startDate.toISOString();
  }
}

// Validate required environment variables
const validateConfig = () => {
  const requiredVars = {
    VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
    VITE_COMPANY_ID: import.meta.env.VITE_COMPANY_ID,
    VITE_API_KEY: import.meta.env.VITE_API_KEY,
  };

  const missing = Object.entries(requiredVars)
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missing.length > 0) {
    console.error('Missing required environment variables:', missing);
    console.error('Please create apps/dashboard/.env.local with the required variables.');
    console.error('See .env.example for template.');
  }

  return {
    baseUrl: requiredVars.VITE_API_BASE_URL || '',
    companyId: requiredVars.VITE_COMPANY_ID || '',
    apiKey: requiredVars.VITE_API_KEY || '',
    hasCredentials: missing.length === 0,
  };
};

const config = validateConfig();

export const crimeApi = new CrimeApiClient({
  enableMockData: !config.hasCredentials,
  baseUrl: config.baseUrl,
  companyId: config.companyId,
  apiKey: config.apiKey,
});

export default CrimeApiClient;