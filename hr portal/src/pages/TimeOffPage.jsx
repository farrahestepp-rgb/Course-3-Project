import React, { useContext } from 'react';
import TimeOffForm from '../components/TimeOffForm';
import TimeOffList from '../components/TimeOffList';
import useEmployees from '../hooks/useEmployees';
import { TimeOffContext } from '../contexts/TimeOffContext';

export default function TimeOffPage() {
  const { employees } = useEmployees();
  const { state, addRequest } = useContext(TimeOffContext);

  return (
    <div>
      <h2>Time Off</h2>
      <div className="grid">
        <div>
          <TimeOffForm employees={employees} onSubmit={addRequest} />
        </div>
        <div>
          <h3>Recent Requests</h3>
          <TimeOffList requests={state.requests.slice(0,10)} employees={employees} />
        </div>
      </div>
    </div>
  );
}
