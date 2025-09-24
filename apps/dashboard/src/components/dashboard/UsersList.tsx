import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { crimeApi } from '../../services/crimeApi.js';
import { format, isValid } from 'date-fns';
import { formatDistanceToNow } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const UsersList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('-last_seen');
  const [filterBy, setFilterBy] = useState('');
  const [eventOffset, setEventOffset] = useState(0);
  const eventLimit = 30;

  const safeFormatDate = (dateString: string, formatString: string): string => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    if (!isValid(date)) return 'Invalid Date';
    return format(date, formatString);
  };

  const { data: users, isLoading, error } = useQuery({
    queryKey: ['endusers', sortBy, filterBy],
    queryFn: () => crimeApi.getEndUsers({
      limit: 20,
      sort: sortBy,
      behavior: filterBy || undefined,
    }),
  });

  const { data: searchResults, isLoading: isSearching } = useQuery({
    queryKey: ['endusers-search', searchQuery],
    queryFn: () => crimeApi.searchEndUsers(searchQuery, { limit: 10 }),
    enabled: searchQuery.length > 2,
  });

  const { data: userDetails } = useQuery({
    queryKey: ['enduser-details', selectedUser],
    queryFn: () => selectedUser ? crimeApi.getEndUserDetails(selectedUser) : null,
    enabled: !!selectedUser,
  });

  const { data: activityMetrics, isLoading: isLoadingMetrics } = useQuery({
    queryKey: ['user-activity-metrics'],
    queryFn: () => crimeApi.getUserActivityMetrics(),
  });

  const { data: userEvents, isLoading: isLoadingEvents } = useQuery({
    queryKey: ['enduser-events', selectedUser, eventOffset],
    queryFn: () => selectedUser ? crimeApi.getEndUserEvents(selectedUser, {
      limit: eventLimit,
      offset: eventOffset
    }) : null,
    enabled: !!selectedUser,
  });

  const displayUsers = searchQuery.length > 2 ? searchResults?.items : users?.items;

  const getBehaviorColor = (behavior: string) => {
    switch (behavior) {
      case 'active': return 'text-accent-400';
      case 'new': return 'text-blue-400';
      case 'returning': return 'text-green-400';
      case 'churned': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'web': return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      );
      case 'ios': return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      );
      case 'android': return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      );
      case 'api': return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
      default: return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    }
  };

  if (isLoading) {
    return (
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-slate-700 rounded w-32"></div>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-slate-700 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <div className="text-red-400">Error loading users: {(error as any).message}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Conversion Funnel Metrics */}
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Conversion Funnel</h3>
          <div className="text-slate-400 text-sm">Registration & Payment Conversions</div>
        </div>

        {/* Main Metrics Grid - 4 time periods */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Today */}
          <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-green-400 font-semibold">Today</h4>
                <div className="text-green-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Registered:</span>
                  <span className="text-white">
                    {isLoadingMetrics ? '...' :
                      `${activityMetrics?.today?.registeredUsers || 0} (${activityMetrics?.today?.registrationRate || 0}%)`
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Active:</span>
                  <span className="text-cyan-400">{isLoadingMetrics ? '...' : activityMetrics?.today?.activeUsers || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Payment:</span>
                  <span className="text-amber-400">
                    {isLoadingMetrics ? '...' :
                      `${activityMetrics?.today?.paymentMethodsAdded || 0} (${activityMetrics?.today?.paymentMethodRate || 0}%)`
                    }
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Last 3 Days */}
          <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-cyan-400 font-semibold">3 Days</h4>
                <div className="text-cyan-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Registered:</span>
                  <span className="text-white">
                    {isLoadingMetrics ? '...' :
                      `${activityMetrics?.last3Days?.registeredUsers || 0} (${activityMetrics?.last3Days?.registrationRate || 0}%)`
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Active:</span>
                  <span className="text-cyan-400">{isLoadingMetrics ? '...' : activityMetrics?.last3Days?.activeUsers || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Payment:</span>
                  <span className="text-amber-400">
                    {isLoadingMetrics ? '...' :
                      `${activityMetrics?.last3Days?.paymentMethodsAdded || 0} (${activityMetrics?.last3Days?.paymentMethodRate || 0}%)`
                    }
                  </span>
                </div>
                {activityMetrics?.last3Days?.avgDailyActive && (
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Avg/day:</span>
                    <span>{activityMetrics.last3Days.avgDailyActive}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Last 7 Days */}
          <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-blue-400 font-semibold">7 Days</h4>
                <div className="text-blue-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Registered:</span>
                  <span className="text-white">
                    {isLoadingMetrics ? '...' :
                      `${activityMetrics?.last7Days?.registeredUsers || 0} (${activityMetrics?.last7Days?.registrationRate || 0}%)`
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Active:</span>
                  <span className="text-cyan-400">{isLoadingMetrics ? '...' : activityMetrics?.last7Days?.activeUsers || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Payment:</span>
                  <span className="text-amber-400">
                    {isLoadingMetrics ? '...' :
                      `${activityMetrics?.last7Days?.paymentMethodsAdded || 0} (${activityMetrics?.last7Days?.paymentMethodRate || 0}%)`
                    }
                  </span>
                </div>
                {activityMetrics?.last7Days?.avgDailyActive && (
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Avg/day:</span>
                    <span>{activityMetrics.last7Days.avgDailyActive}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Last 30 Days */}
          <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-purple-400 font-semibold">30 Days</h4>
                <div className="text-purple-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Registered:</span>
                  <span className="text-white">
                    {isLoadingMetrics ? '...' :
                      `${activityMetrics?.last30Days?.registeredUsers || 0} (${activityMetrics?.last30Days?.registrationRate || 0}%)`
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Active:</span>
                  <span className="text-cyan-400">{isLoadingMetrics ? '...' : activityMetrics?.last30Days?.activeUsers || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Payment:</span>
                  <span className="text-amber-400">
                    {isLoadingMetrics ? '...' :
                      `${activityMetrics?.last30Days?.paymentMethodsAdded || 0} (${activityMetrics?.last30Days?.paymentMethodRate || 0}%)`
                    }
                  </span>
                </div>
                {activityMetrics?.last30Days?.avgDailyActive && (
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Avg/day:</span>
                    <span>{activityMetrics.last30Days.avgDailyActive}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Recent Active Users</h2>
          <p className="text-slate-400 text-sm mt-1">
            Users filtered to show active users by default
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search users by ID or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-2 w-64 text-sm"
            />
            {isSearching && (
              <div className="absolute right-3 top-3">
                <div className="animate-spin h-4 w-4 border-2 border-slate-400 border-t-white rounded-full"></div>
              </div>
            )}
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-700 text-white border border-slate-600 rounded-lg px-3 py-2 text-sm"
          >
            <option value="-last_seen">Last Seen (Recent)</option>
            <option value="last_seen">Last Seen (Oldest)</option>
            <option value="-created_at">Created (Recent)</option>
            <option value="created_at">Created (Oldest)</option>
          </select>

          {/* Filter */}
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="bg-slate-700 text-white border border-slate-600 rounded-lg px-3 py-2 text-sm"
          >
            <option value="active">Active</option>
            <option value="">All Users</option>
            <option value="new">New</option>
            <option value="returning">Returning</option>
            <option value="churned">Churned</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Users List */}
        <div className="bg-slate-800 rounded-lg border border-slate-700">
          <div className="p-4 border-b border-slate-700">
            <h3 className="text-lg font-medium text-white">
              {searchQuery ? `Search Results (${displayUsers?.length || 0})` : `Recent Active Users (${displayUsers?.length || 0})`}
            </h3>
          </div>

          <div>
            {!displayUsers || displayUsers.length === 0 ? (
              <div className="p-6 text-center text-slate-400">
                {searchQuery ? 'No users found matching your search' : 'No users found'}
              </div>
            ) : (
              <div className="divide-y divide-slate-700">
                {displayUsers.map((user) => (
                  <div
                    key={user.id}
                    onClick={() => {
                      console.log('User clicked:', user.id);
                      setSelectedUser(user.id);
                      setEventOffset(0); // Reset pagination when selecting new user
                    }}
                    className={`p-4 cursor-pointer hover:bg-slate-700 transition-colors ${selectedUser === user.id ? 'bg-slate-700' : ''
                      }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <div className="text-slate-400">{getPlatformIcon(user.platform)}</div>
                          <div>
                            <p className="text-sm font-medium text-white truncate">
                              {user.email || user.external_id || user.id}
                            </p>
                            <p className="text-xs text-slate-400">
                              ID: {user.id.slice(0, 8)}...
                            </p>
                          </div>
                        </div>

                        <div className="mt-2 flex items-center gap-4 text-xs text-slate-400">
                          <span className={getBehaviorColor(user.behavior)}>
                            {user.behavior}
                          </span>
                          <span>{user.total_events} events</span>
                          <span>Last: {safeFormatDate(user.last_seen, 'MMM d, HH:mm')}</span>
                        </div>

                        {user.recent_events && user.recent_events.length > 0 && (
                          <div className="mt-2 flex items-center gap-2 text-xs">
                            <span className="text-slate-500">Recent:</span>
                            {user.recent_events.slice(0, 3).map((event, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-slate-900 rounded text-slate-400">
                                {event.event_code}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* User Details */}
        <div className="bg-slate-800 rounded-lg border border-slate-700">
          <div className="p-4 border-b border-slate-700">
            <h3 className="text-lg font-medium text-white">User Details</h3>
          </div>

          {!selectedUser ? (
            <div className="p-6 text-center text-slate-400">
              Select a user to view details
            </div>
          ) : !userDetails ? (
            <div className="p-6">
              <div className="animate-pulse space-y-4">
                <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                <div className="h-4 bg-slate-700 rounded w-1/2"></div>
                <div className="h-32 bg-slate-700 rounded"></div>
              </div>
            </div>
          ) : (
            <div className="p-4 space-y-4">
              {/* User Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="text-slate-400">{getPlatformIcon(userDetails.platform)}</div>
                  <div>
                    <h4 className="text-white font-medium">
                      {userDetails.email || userDetails.external_id || 'Anonymous User'}
                    </h4>
                    <p className="text-xs text-slate-400">ID: {userDetails.id}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-xs text-slate-400">Status</p>
                    <p className={`text-sm font-medium ${getBehaviorColor(userDetails.behavior)}`}>
                      {userDetails.behavior}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Platform</p>
                    <p className="text-sm text-white">{userDetails.platform}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Total Events</p>
                    <p className="text-sm text-white">{userDetails.total_events}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Sessions</p>
                    <p className="text-sm text-white">{userDetails.total_sessions || 0}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 mt-4">
                  <div>
                    <p className="text-xs text-slate-400">First Seen</p>
                    <p className="text-sm text-white">
                      {safeFormatDate(userDetails.first_seen, 'MMM d, yyyy HH:mm')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Last Seen</p>
                    <p className="text-sm text-white">
                      {safeFormatDate(userDetails.last_seen, 'MMM d, yyyy HH:mm')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Event Stream */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <h5 className="text-sm font-medium text-white">
                    Event Stream {userEvents?.total ? `(${userEvents.total} total)` : ''}
                  </h5>
                  {userEvents && userEvents.total > eventLimit && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEventOffset(Math.max(0, eventOffset - eventLimit))}
                        disabled={eventOffset === 0}
                        className="px-2 py-1 text-xs font-medium text-gray-400 bg-slate-800 border border-slate-600 rounded hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-3 h-3 inline-block" />
                        Prev
                      </button>
                      <span className="text-xs text-slate-400 py-1">
                        {Math.floor(eventOffset / eventLimit) + 1} / {Math.ceil((userEvents.total || 0) / eventLimit)}
                      </span>
                      <button
                        onClick={() => setEventOffset(eventOffset + eventLimit)}
                        disabled={eventOffset + eventLimit >= (userEvents?.total || 0)}
                        className="px-2 py-1 text-xs font-medium text-gray-400 bg-slate-800 border border-slate-600 rounded hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next
                        <ChevronRight className="w-3 h-3 inline-block" />
                      </button>
                    </div>
                  )}
                </div>

                {isLoadingEvents ? (
                  <div className="flex justify-center py-4">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-accent-400"></div>
                  </div>
                ) : !userEvents || !userEvents.events || userEvents.events.length === 0 ? (
                  <div className="text-center py-4 text-slate-400 text-sm">
                    No events found for this user
                  </div>
                ) : (
                  <div className="space-y-2">
                    {userEvents.events.map((event: any) => (
                      <div key={event.id} className="bg-slate-900 rounded p-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <span className="text-sm font-medium text-white font-mono">
                              {event.code || event.event_code}
                            </span>
                            {event.context && (() => {
                              // Try to parse context if it's a string
                              let contextData = event.context;
                              if (typeof contextData === 'string') {
                                try {
                                  contextData = JSON.parse(contextData);
                                } catch (e) {
                                  // If parsing fails, keep as string
                                }
                              }

                              const contextKeys = typeof contextData === 'object' ? Object.keys(contextData) : [];

                              if (contextKeys.length > 0 || typeof contextData === 'string') {
                                return (
                                  <div className="mt-2 p-2 bg-slate-800 rounded text-xs overflow-x-auto">
                                    {typeof contextData === 'object' ? (
                                      <table className="w-full">
                                        <tbody>
                                          {Object.entries(contextData).map(([key, value]) => (
                                            <tr key={key} className="border-b border-slate-700 last:border-0">
                                              <td className="text-slate-500 pr-3 py-0.5 align-top whitespace-nowrap">{key}:</td>
                                              <td className="text-slate-300 py-0.5">
                                                {typeof value === 'object' ?
                                                  <pre className="text-xs">{JSON.stringify(value, null, 2)}</pre> :
                                                  String(value)
                                                }
                                              </td>
                                            </tr>
                                          ))}
                                        </tbody>
                                      </table>
                                    ) : (
                                      <pre className="text-slate-400">{String(contextData)}</pre>
                                    )}
                                  </div>
                                );
                              }
                              return null;
                            })()}
                          </div>
                          <span className="text-xs text-slate-500 ml-3 whitespace-nowrap">
                            {formatDistanceToNow(new Date(event.created_at), { addSuffix: true })}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};