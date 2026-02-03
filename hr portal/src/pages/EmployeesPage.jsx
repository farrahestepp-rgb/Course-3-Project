import React from 'react';
import EmployeeList from '../components/EmployeeList';
import useEmployees from '../hooks/useEmployees';

export default function EmployeesPage() {
  const { employees } = useEmployees();

  return (
    <div>
      <h2>Employees</h2>
      <EmployeeList employees={employees} />
    </div>
  );
}
