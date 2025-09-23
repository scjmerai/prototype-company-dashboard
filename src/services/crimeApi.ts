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
        'x-api-key': this.apiKey,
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
    return this.makeRequest<EndUsersListResponse>(
      `/companies/${this.companyId}/endusers`,
      params
    );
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
    return this.makeRequest<EndUsersListResponse>(
      `/companies/${this.companyId}/endusers/search`,
      { q: query, ...params }
    );
  }

  async getCompanyEvents(params: {
    limit?: number;
    offset?: number;
    type?: EventType;
    code?: string;
  } = {}): Promise<CompanyEventsListResponse> {
    return this.makeRequest<CompanyEventsListResponse>(
      `/companies/${this.companyId}/events`,
      params
    );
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

export const crimeApi = new CrimeApiClient({
  enableMockData: false,
  baseUrl: '/api/crime-and-configuration',
  companyId: 'TBD',
  apiKey: 'TBD',
});

export default CrimeApiClient;