import React from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout.js';
import { UsersList } from '../components/dashboard/UsersList.js';

export const Users: React.FC = () => {
  return (
    <DashboardLayout>
      <UsersList />
    </DashboardLayout>
  );
};