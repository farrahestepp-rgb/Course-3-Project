import React from 'react';

export default function TimeOffRequestItem({ req, employeeName, onApprove, onReject }) {
  return (
    <div className={`card request-item ${req.status}`}> 
      <div className="request-header">
        <strong>{employeeName}</strong>
        <span className="status">{req.status}</span>
      </div>
      <div className="request-body">
        <div>{req.startDate} → {req.endDate} • {req.type}</div>
        {req.notes && <div className="notes">{req.notes}</div>}
      </div>
      <div className="request-actions">
        {req.status === 'pending' && (
          <>
            <button className="btn" onClick={() => onApprove?.(req.id)}>Approve</button>
            <button className="btn danger" onClick={() => onReject?.(req.id)}>Reject</button>
          </>
        )}
      </div>
    </div>
  );
}
