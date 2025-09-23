import React from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout.js';
import { AcquisitionPanel } from '../components/dashboard/AcquisitionPanel.js';

export const Dashboard: React.FC = () => {
  return (
    <DashboardLayout>
      <AcquisitionPanel />

      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h2 className="text-xl font-semibold text-white mb-4">Crime API Dashboard Prototype</h2>
        <p className="text-slate-300 mb-4">
          This prototype demonstrates the Crime API's attribution analytics endpoint.
          The API currently provides attribution data based on USER_ACQUIRED events and conversion tracking.
        </p>
        <p className="text-slate-400 text-sm">
          Note: Additional panels like engagement heatmaps, revenue metrics, and creator analytics
          would require additional endpoints to be implemented in the Crime API.
        </p>
      </div>
    </DashboardLayout>
  );
};