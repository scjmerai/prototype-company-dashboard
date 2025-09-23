import { useQuery } from '@tanstack/react-query';
import { crimeApi } from '../services/crimeApi.js';

export const useDashboardMetrics = () => {
  return useQuery({
    queryKey: ['dashboard-metrics'],
    queryFn: () => crimeApi.getDashboardMetrics(),
    refetchInterval: 30000,
    staleTime: 15000,
  });
};