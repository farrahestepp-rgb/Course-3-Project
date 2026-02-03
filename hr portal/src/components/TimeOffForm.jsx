import React, { useState } from 'react';

export default function TimeOffForm({ employees = [], onSubmit }) {
  const [employeeId, setEmployeeId] = useState(employees[0]?.id || '');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [type, setType] = useState('vacation');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!employeeId || !startDate || !endDate) {
      setError('Please fill all required fields.');
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      setError('Start date cannot be after end date.');
      return;
    }
    setError('');
    const req = {
      id: Date.now().toString(),
      employeeId,
      startDate,
      endDate,
      type,
      notes,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    onSubmit?.(req);

    setStartDate('');
    setEndDate('');
    setType('vacation');
    setNotes('');
  };

  return (
    <form className="card form timeoff-form" onSubmit={handleSubmit}>
      <h4>New Time-off Request</h4>
      {error && <div className="error">{error}</div>}

      <label>
        Employee
        <select value={employeeId} onChange={e => setEmployeeId(e.target.value)}>
          <option value="">— select employee —</option>
          {employees.map(emp => (
            <option key={emp.id} value={emp.id}>{emp.name} • {emp.title}</option>
          ))}
        </select>
      </label>

      <label>
        Start Date
        <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required />
      </label>

      <label>
        End Date
        <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} required />
      </label>

      <label>
        Type of Leave
        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="vacation">Vacation</option>
          <option value="sick">Sick</option>
          <option value="personal">Personal</option>
          <option value="unpaid">Unpaid</option>
        </select>
      </label>

      <label>
        Notes
        <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Optional notes" />
      </label>

      <div className="form-actions">
        <button className="btn primary" type="submit">Submit Request</button>
      </div>
    </form>
  );
}
