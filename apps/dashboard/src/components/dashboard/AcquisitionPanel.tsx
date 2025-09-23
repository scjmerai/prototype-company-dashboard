import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { useAttribution } from '../../hooks/useAttribution.js';
import { KPICard } from '../layout/KPICard.js';

export const AcquisitionPanel: React.FC = () => {
  const { data: attribution, isLoading, error } = useAttribution('30d', 'all', 'PURCHASE_COMPLETED');

  if (isLoading) {
    return (
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <div className="animate-pulse">
          <div className="h-6 bg-slate-700 rounded w-64 mb-4"></div>
          <div className="h-32 bg-slate-700 rounded"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <div className="text-red-400">Error loading attribution data: {(error as any).message}</div>
      </div>
    );
  }

  const hasData = attribution && attribution.attribution && attribution.attribution.length > 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">User Attribution Analytics</h2>
        <div className="text-sm text-slate-400">
          Period: {new Date(attribution?.period.start || '').toLocaleDateString()} - {new Date(attribution?.period.end || '').toLocaleDateString()}
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard
          title="Total Users Acquired"
          value={attribution?.summary.totalUsers.toLocaleString() || '0'}
          icon={<span>👥</span>}
        />
        <KPICard
          title="Total Conversions"
          value={attribution?.summary.totalConversions.toLocaleString() || '0'}
          icon={<span>✅</span>}
        />
        <KPICard
          title="Overall Conversion Rate"
          value={`${(attribution?.summary.conversionRate || 0).toFixed(1)}%`}
          icon={<span>📊</span>}
        />
      </div>

      {!hasData ? (
        <div className="bg-slate-800 rounded-lg p-8 border border-slate-700">
          <div className="text-center">
            <h3 className="text-lg font-medium text-white mb-2">No Attribution Data Available</h3>
            <p className="text-slate-400 mb-4">
              The Crime API is working correctly, but there are no USER_ACQUIRED events tracked yet.
            </p>
            <div className="bg-slate-900 rounded-lg p-4 text-left max-w-2xl mx-auto">
              <p className="text-sm text-slate-300 mb-2">To start tracking attribution:</p>
              <pre className="text-xs text-slate-400 bg-slate-950 p-3 rounded overflow-x-auto">
{`// Track user acquisition with attribution
POST /api/events
Headers: {
  "x-project-key": "your-project-key"
}
Body: {
  "endUserId": "user-123",
  "eventCode": "USER_ACQUIRED",
  "context": {
    "network": "NetworkA",
    "subid1": "campaign123",
    "subid2": "creative456"
  }
}`}
              </pre>
              <p className="text-xs text-slate-500 mt-2">
                Project keys: Use one of your project keys (crakmedia, flirty8, erosmate)
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Attribution Table */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-medium text-white mb-4">Attribution Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-slate-400">Source</th>
                    <th className="text-right py-3 px-4 text-slate-400">Users</th>
                    <th className="text-right py-3 px-4 text-slate-400">Conversions</th>
                    <th className="text-right py-3 px-4 text-slate-400">Conv. Rate</th>
                    <th className="text-right py-3 px-4 text-slate-400">Avg Time to Convert</th>
                  </tr>
                </thead>
                <tbody>
                  {attribution.attribution.map((row) => (
                    <tr key={row.groupValue} className="border-b border-slate-700">
                      <td className="py-3 px-4 text-white font-medium">{row.groupValue}</td>
                      <td className="py-3 px-4 text-right text-slate-300">{row.users.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-accent-400">{row.conversions.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-slate-300">{row.conversionRate.toFixed(1)}%</td>
                      <td className="py-3 px-4 text-right text-slate-300">
                        {row.averageTimeToConversion ? `${row.averageTimeToConversion.toFixed(1)}h` : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};