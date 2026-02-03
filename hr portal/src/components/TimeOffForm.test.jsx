import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TimeOffForm from './TimeOffForm';

test('submits form with selected employee and dates', () => {
  const employees = [{ id: 'e1', name: 'Alice Johnson', title: 'Engineer' }];
  const onSubmit = jest.fn();
  render(<TimeOffForm employees={employees} onSubmit={onSubmit} />);

  // Choose employee
  fireEvent.change(screen.getByLabelText(/employee/i), { target: { value: 'e1' } });
  fireEvent.change(screen.getByLabelText(/start date/i), { target: { value: '2026-02-10' } });
  fireEvent.change(screen.getByLabelText(/end date/i), { target: { value: '2026-02-12' } });
  fireEvent.click(screen.getByRole('button', { name: /submit request/i }));

  expect(onSubmit).toHaveBeenCalledTimes(1);
  const payload = onSubmit.mock.calls[0][0];
  expect(payload.employeeId).toBe('e1');
  expect(payload.startDate).toBe('2026-02-10');
  expect(payload.endDate).toBe('2026-02-12');
  expect(payload.type).toBe('vacation');
});
