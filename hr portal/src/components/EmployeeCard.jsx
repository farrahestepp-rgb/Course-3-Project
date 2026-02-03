import React from 'react';

export default function EmployeeCard({ employee }) {
  return (
    <div className="card employee-card">
      <div className="employee-avatar">{employee.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
      <div className="employee-info">
        <div className="name">{employee.name}</div>
        <div className="meta">{employee.title}</div>
      </div>
    </div>
  );
}
