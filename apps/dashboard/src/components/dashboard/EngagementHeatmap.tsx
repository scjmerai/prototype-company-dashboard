import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { crimeApi } from '../../services/crimeApi.js';

export const EngagementHeatmap: React.FC = () => {
  const { data: heatmapData, isLoading } = useQuery({
    queryKey: ['engagement-heatmap'],
    queryFn: () => crimeApi.getEngagementHeatmap('7d'),
    refetchInterval: 60000,
  });

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const getActivityLevel = (day: number, hour: number) => {
    const dataPoint = heatmapData?.find(d => d.day === day && d.hour === hour);
    return dataPoint?.activityLevel || 0;
  };

  const getIntensityClass = (level: number) => {
    if (level >= 80) return 'bg-accent-500';
    if (level >= 60) return 'bg-accent-400';
    if (level >= 40) return 'bg-yellow-500';
    if (level >= 20) return 'bg-orange-400';
    if (level >= 10) return 'bg-red-400';
    return 'bg-slate-700';
  };

  const getActivityEmoji = (level: number) => {
    if (level >= 80) return '🔥';
    if (level >= 60) return '📈';
    if (level >= 40) return '📊';
    if (level >= 20) return '📉';
    return '💤';
  };

  if (isLoading) {
    return (
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <div className="animate-pulse">
          <div className="h-6 bg-slate-700 rounded w-64 mb-4"></div>
          <div className="grid grid-cols-25 gap-1">
            {Array.from({ length: 168 }).map((_, i) => (
              <div key={i} className="h-6 bg-slate-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">User Engagement Heatmap</h2>
        <div className="text-sm text-slate-400">7-day activity pattern</div>
      </div>

      {/* Peak Hours Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-white">8PM - 11PM</div>
              <div className="text-slate-400">Peak Hours</div>
            </div>
            <div className="text-2xl">🌟</div>
          </div>
        </div>
        
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-white">Weekends</div>
              <div className="text-slate-400">Highest Activity</div>
            </div>
            <div className="text-2xl">🔥</div>
          </div>
        </div>
        
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-white">4AM - 6AM</div>
              <div className="text-slate-400">Lowest Activity</div>
            </div>
            <div className="text-2xl">💤</div>
          </div>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <div className="space-y-4">
          {/* Hour labels */}
          <div className="flex items-center">
            <div className="w-12"></div>
            <div className="flex-1 grid grid-cols-24 gap-1 text-xs text-slate-400">
              {hours.map(hour => (
                <div key={hour} className="text-center">
                  {hour % 6 === 0 ? `${hour}h` : ''}
                </div>
              ))}
            </div>
          </div>

          {/* Heatmap rows */}
          {daysOfWeek.map((day, dayIndex) => (
            <div key={day} className="flex items-center">
              <div className="w-12 text-sm text-slate-400 font-medium">{day}</div>
              <div className="flex-1 grid grid-cols-24 gap-1">
                {hours.map(hour => {
                  const level = getActivityLevel(dayIndex, hour);
                  return (
                    <div
                      key={`${dayIndex}-${hour}`}
                      className={`h-8 rounded-sm ${getIntensityClass(level)} relative group cursor-pointer transition-all duration-200 hover:scale-110`}
                      title={`${day} ${hour}:00 - Activity: ${level.toFixed(0)}%`}
                    >
                      {level >= 80 && (
                        <span className="absolute inset-0 flex items-center justify-center text-xs">
                          {getActivityEmoji(level)}
                        </span>
                      )}
                      
                      {/* Hover tooltip */}
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap">
                        {day} {hour}:00<br />
                        Activity: {level.toFixed(0)}%
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Legend */}
          <div className="flex items-center justify-center space-x-8 pt-4 border-t border-slate-700">
            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <span>Low</span>
              <div className="flex space-x-1">
                <div className="w-4 h-4 bg-slate-700 rounded-sm"></div>
                <div className="w-4 h-4 bg-red-400 rounded-sm"></div>
                <div className="w-4 h-4 bg-orange-400 rounded-sm"></div>
                <div className="w-4 h-4 bg-yellow-500 rounded-sm"></div>
                <div className="w-4 h-4 bg-accent-400 rounded-sm"></div>
                <div className="w-4 h-4 bg-accent-500 rounded-sm"></div>
              </div>
              <span>High</span>
            </div>
          </div>
        </div>
      </div>

      {/* Engagement Insights */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-lg font-medium text-white mb-4">Engagement Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-slate-400">OPTIMAL TIMING</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Best time for notifications</span>
                <span className="text-accent-400 font-medium">8:00 PM - 10:00 PM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Peak weekday activity</span>
                <span className="text-accent-400 font-medium">Friday evening</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Weekend peak</span>
                <span className="text-accent-400 font-medium">Saturday night</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-slate-400">ACTIVITY PATTERNS</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Average session length</span>
                <span className="text-white font-medium">24.5 minutes</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Messages per active hour</span>
                <span className="text-white font-medium">4.7 avg</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Weekend activity boost</span>
                <span className="text-accent-400 font-medium">+34%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};