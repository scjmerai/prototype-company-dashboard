import { useQuery } from '@tanstack/react-query';
import { crimeApi } from '../services/crimeApi.js';
import type { TimeRange, GroupBy, ConversionEvent } from '../services/types.js';

export const useAttribution = (
  timeRange: TimeRange = '30d',
  groupBy: GroupBy = 'network',
  conversionEvent: ConversionEvent = 'PURCHASE_COMPLETED'
) => {
  return useQuery({
    queryKey: ['attribution', timeRange, groupBy, conversionEvent],
    queryFn: () => crimeApi.getAttributionAnalytics(timeRange, groupBy, conversionEvent),
    refetchInterval: 30000, // Refresh every 30 seconds
    staleTime: 15000, // Consider data stale after 15 seconds
  });
};