import React, { useContext } from 'react';
import { TimeOffContext } from '../contexts/TimeOffContext';

export default function DashboardPage() {
  const { state } = useContext(TimeOffContext);
  const total = state.requests.length;
  const pending = state.requests.filter(r => r.status === 'pending').length;

  return (
    <div>
      <h2>Dashboard</h2>
      <div className="grid">
        <div className="card stat">
          <div className="stat-title">Total Requests</div>
          <div className="stat-value">{total}</div>
        </div>
        <div className="card stat">
          <div className="stat-title">Pending</div>
          <div className="stat-value">{pending}</div>
        </div>
      </div>
    </div>
  );
}
