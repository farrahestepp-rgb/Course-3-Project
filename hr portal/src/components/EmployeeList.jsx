import React from 'react';
import EmployeeCard from './EmployeeCard';

export default function EmployeeList({ employees = [] }) {
  return (
    <div className="list employees-list">
      {employees.map(emp => (
        <EmployeeCard key={emp.id} employee={emp} />
      ))}
    </div>
  );
}
