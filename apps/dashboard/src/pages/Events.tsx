import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { DashboardLayout } from '../components/layout/DashboardLayout.js';
import { crimeApi } from '../services/crimeApi.js';
import { EventType } from '../services/types.js';
import { format, isValid } from 'date-fns';

export const Events: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<EventType | ''>('');
  const [sortBy, setSortBy] = useState('-createdAt');
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);

  const safeFormatDate = (dateString: string, formatString: string): string => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    if (!isValid(date)) return 'Invalid Date';
    return format(date, formatString);
  };

  const { data: events, isLoading, error } = useQuery({
    queryKey: ['company-events', typeFilter, searchQuery],
    queryFn: () => crimeApi.getCompanyEvents({
      limit: 50,
      type: typeFilter || undefined,
      code: searchQuery || undefined,
    }),
  });

  const getEventTypeColor = (type: EventType) => {
    switch (type) {
      case EventType.ACTION: return 'text-blue-400 bg-blue-900/30';
      case EventType.NAVIGATION: return 'text-green-400 bg-green-900/30';
      case EventType.VIEW: return 'text-purple-400 bg-purple-900/30';
      case EventType.CUSTOM: return 'text-orange-400 bg-orange-900/30';
      default: return 'text-slate-400 bg-slate-900/30';
    }
  };

  const getEventTypeIcon = (type: EventType) => {
    switch (type) {
      case EventType.ACTION: return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
      case EventType.NAVIGATION: return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      );
      case EventType.VIEW: return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      );
      case EventType.CUSTOM: return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
      default: return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      );
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-slate-700 rounded w-32"></div>
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-16 bg-slate-700 rounded"></div>
            ))}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="text-red-400">Error loading events: {(error as any).message}</div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header & Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-white">Registered Events</h2>
            <p className="text-slate-400 text-sm mt-1">
              Manage and monitor your company's registered event types
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search by event code..."
                value={searchQuery}
                onChange={(e) => {
                  console.log('Search input changed:', e.target.value);
                  setSearchQuery(e.target.value);
                }}
                className="bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-2 w-64 text-sm"
              />
            </div>

            {/* Type Filter */}
            <select
              value={typeFilter}
              onChange={(e) => {
                console.log('Filter changed:', e.target.value);
                setTypeFilter(e.target.value as EventType | '');
              }}
              className="bg-slate-700 text-white border border-slate-600 rounded-lg px-3 py-2 text-sm"
            >
              <option value="">All Types</option>
              <option value={EventType.ACTION}>Action</option>
              <option value={EventType.NAVIGATION}>Navigation</option>
              <option value={EventType.VIEW}>View</option>
              <option value={EventType.CUSTOM}>Custom</option>
            </select>
          </div>
        </div>

        {/* Events Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Events</p>
                <p className="text-2xl font-bold text-white">{events?.items?.length || 0}</p>
              </div>
              <div className="text-slate-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </div>

          {Object.values(EventType).map((type) => {
            const count = events?.items?.filter(event => event.type === type).length || 0;
            return (
              <div key={type} className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm capitalize">{type}</p>
                    <p className="text-2xl font-bold text-white">{count}</p>
                  </div>
                  <div className="text-slate-400">{getEventTypeIcon(type)}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Events List */}
        <div className="bg-slate-800 rounded-lg border border-slate-700">
          <div className="p-4 border-b border-slate-700">
            <h3 className="text-lg font-medium text-white">
              Events ({events?.items?.length || 0})
            </h3>
          </div>

          {!events || !events.items || events.items.length === 0 ? (
            <div className="p-6 text-center text-slate-400">
              {searchQuery || typeFilter ? 'No events found matching your filters' : 'No events registered yet'}
            </div>
          ) : (
            <div className="divide-y divide-slate-700">
              {events.items.map((event) => (
                <div
                  key={event.id}
                  onClick={() => {
                    console.log('Event clicked:', event.code, event.id);
                    setExpandedEvent(expandedEvent === event.id ? null : event.id);
                  }}
                  className="p-4 cursor-pointer hover:bg-slate-700 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3">
                        <div className="text-slate-400">{getEventTypeIcon(event.type)}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-white font-medium">{event.code}</h4>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEventTypeColor(event.type)}`}>
                              {event.type}
                            </span>
                          </div>
                          <p className="text-slate-300 text-sm">{event.description}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                            <span>ID: {event.id.slice(0, 8)}...</span>
                            <span>Created: {safeFormatDate(event.createdAt, 'MMM d, yyyy HH:mm')}</span>
                            {event.updatedAt !== event.createdAt && (
                              <span>Updated: {safeFormatDate(event.updatedAt, 'MMM d, yyyy HH:mm')}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Expand/Collapse indicator */}
                    <div className="ml-4">
                      <svg
                        className={`w-5 h-5 text-slate-400 transition-transform ${expandedEvent === event.id ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {/* Expandable Details */}
                  {expandedEvent === event.id && (
                    <div className="mt-4 pt-4 border-t border-slate-600">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <h5 className="text-white font-medium mb-2">Event Details</h5>
                          <div className="space-y-1 text-slate-300">
                            <div><span className="text-slate-400">Full ID:</span> {event.id}</div>
                            <div><span className="text-slate-400">Type:</span> {event.type}</div>
                            <div><span className="text-slate-400">Code:</span> {event.code}</div>
                            {event.description && (
                              <div><span className="text-slate-400">Description:</span> {event.description}</div>
                            )}
                          </div>
                        </div>
                        <div>
                          <h5 className="text-white font-medium mb-2">Timestamps</h5>
                          <div className="space-y-1 text-slate-300">
                            <div><span className="text-slate-400">Created:</span> {safeFormatDate(event.createdAt, 'PPpp')}</div>
                            <div><span className="text-slate-400">Updated:</span> {safeFormatDate(event.updatedAt, 'PPpp')}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};