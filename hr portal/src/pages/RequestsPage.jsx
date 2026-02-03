import React, { useContext } from 'react';
import TimeOffList from '../components/TimeOffList';
import useEmployees from '../hooks/useEmployees';
import { TimeOffContext } from '../contexts/TimeOffContext';
import { AuthContext } from '../contexts/AuthContext';

export default function RequestsPage() {
  const { employees } = useEmployees();
  const { state, approveRequest, rejectRequest } = useContext(TimeOffContext);
  const { currentUser } = useContext(AuthContext);
  const isHR = currentUser?.role === 'hr';

  return (
    <div>
      <h2>Requests</h2>
      <TimeOffList requests={state.requests} employees={employees} onApprove={isHR ? approveRequest : undefined} onReject={isHR ? rejectRequest : undefined} />
    </div>
  );
}
