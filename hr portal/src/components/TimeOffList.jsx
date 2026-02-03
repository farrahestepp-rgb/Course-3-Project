import React from 'react';
import TimeOffRequestItem from './TimeOffRequestItem';

export default function TimeOffList({ requests = [], employees = [], onApprove, onReject }) {
  const getName = (id) => employees.find(e => e.id === id)?.name || 'Unknown';

  return (
    <div className="list timeoff-list">
      {requests.length === 0 ? (
        <div className="empty">No requests.</div>
      ) : (
        requests.map(r => (
          <TimeOffRequestItem key={r.id} req={r} employeeName={getName(r.employeeId)} onApprove={onApprove} onReject={onReject} />
        ))
      )}
    </div>
  );
}
