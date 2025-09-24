import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children
}) => {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <h1 className="text-2xl font-bold text-white">Executive Dashboard</h1>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-8 -mb-px">
            <Link
              to="/"
              onClick={() => console.log('Analytics link clicked')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                location.pathname === '/'
                  ? 'border-brand-500 text-brand-400'
                  : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-300'
              }`}
            >
              Analytics
            </Link>
            <Link
              to="/users"
              onClick={() => console.log('Users link clicked')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                location.pathname === '/users'
                  ? 'border-brand-500 text-brand-400'
                  : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-300'
              }`}
            >
              Users
            </Link>
            <Link
              to="/events"
              onClick={() => console.log('Events link clicked')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                location.pathname === '/events'
                  ? 'border-brand-500 text-brand-400'
                  : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-300'
              }`}
            >
              Events
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 border-t border-slate-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center text-sm text-slate-400">
            <span>Crime API Dashboard Prototype</span>
            <span>Last updated: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};