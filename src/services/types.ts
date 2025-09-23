// Types for Crime API integration

export interface AttributionGroup {
  groupValue: string;
  users: number;
  conversions: number;
  conversionRate: number;
  averageTimeToConversion?: number;
}

export interface AttributionAnalytics {
  summary: {
    totalUsers: number;
    totalConversions: number;
    conversionRate: number;
  };
  attribution: AttributionGroup[];
  period: {
    start: string;
    end: string;
  };
}

export interface EventAnalysis {
  eventCode: string;
  count: number;
  uniqueUsers: number;
  avgPerUser: number;
}

export interface CohortAnalytics {
  cohort: {
    definition: any;
    size: number;
    users: string[];
  };
  eventAnalysis: {
    eventCounts: Record<string, number>;
    topEvents: EventAnalysis[];
  };
  retention: {
    day1: number;
    day7: number;
    day30: number;
  };
}

export interface DashboardMetrics {
  activeUsers: number;
  totalRevenue: number;
  newUsers: number;
  conversionRate: number;
  weekOverWeekGrowth: {
    activeUsers: number;
    revenue: number;
    newUsers: number;
  };
}

export interface EngagementData {
  hour: number;
  day: number;
  activityLevel: number; // 0-100
  eventCount: number;
}

export interface CreatorMetrics {
  creatorId: string;
  name: string;
  reach: number;
  purchaseIntents: number;
  revenue: number;
  conversionRate: number;
}

export interface UserJourney {
  path: string[];
  userCount: number;
  conversionRate: number;
  averageValue: number;
}

export interface ChurnRiskUser {
  userId: string;
  riskScore: number; // 0-100
  lastActivity: string;
  indicators: string[];
}

export interface NetworkMetrics {
  avgConnectionsPerUser: number;
  messageVelocity: number;
  creatorConsumerRatio: number;
  viralCoefficient: number;
}

export interface RecentEvent {
  id: string;
  event_code: string;
  created_at: string;
}

export interface EndUser {
  id: string;
  company_id: string;
  external_id?: string;
  email?: string;
  platform: 'web' | 'ios' | 'android' | 'api';
  first_seen: string;
  last_seen: string;
  total_events: number;
  total_sessions?: number;
  behavior: 'active' | 'churned' | 'new' | 'returning';
  recent_events?: RecentEvent[];
}

export interface EndUserEvent {
  id: string;
  code: string;
  context?: Record<string, any>;
  created_at: string;
  session_id?: string;
}

export interface EndUserDetails extends Omit<EndUser, 'recent_events'> {
  metadata?: Record<string, any>;
  recent_events?: EndUserEvent[];
  sessions?: EndUserSession[];
}

export interface EndUserSession {
  id: string;
  platform: string;
  started_at: string;
  ended_at?: string;
  events_count: number;
}

export interface EndUsersListResponse {
  items: EndUser[];
  links: {
    self: string;
    next?: string;
    prev?: string;
  };
}

export interface MockDataConfig {
  enableMockData: boolean;
  companyId?: string;
  apiKey?: string;
  baseUrl?: string;
}

export type TimeRange = '7d' | '30d' | '90d' | '1y';
export type GroupBy = 'network' | 'subid1' | 'subid2' | 'subid3' | 'subid4' | 'all';
export type ConversionEvent = 'PURCHASE_COMPLETED' | 'PAYMENT_METHOD_ADDED' | 'CHAT_MESSAGE_MEDIA_PURCHASE_CLICKED';

export const EventType = {
  ACTION: 'action' as const,
  NAVIGATION: 'navigation' as const,
  VIEW: 'view' as const,
  CUSTOM: 'custom' as const,
};

export type EventType = typeof EventType[keyof typeof EventType];

export interface CompanyEvent {
  id: string;
  companyId: string;
  code: string;
  type: EventType;
  description: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface CompanyEventsListResponse {
  events: CompanyEvent[];
  links: {
    prev?: string;
    next?: string;
  };
}

export interface PeriodConversionMetrics {
  totalUsers: number;
  registeredUsers: number;
  registrationRate: number;
  activeUsers: number;
  paymentMethodsAdded: number;
  paymentMethodRate: number;
  avgDailyActive?: number; // Only for multi-day periods
}

export interface UserActivityMetrics {
  today: PeriodConversionMetrics;
  last3Days: PeriodConversionMetrics;
  last7Days: PeriodConversionMetrics;
  last30Days: PeriodConversionMetrics;
}