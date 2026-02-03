import { timeOffReducer, initialState } from './timeOffReducer';

test('ADD_REQUEST adds a request to the front of the list', () => {
  const req = { id: 'r1', status: 'pending' };
  const next = timeOffReducer(initialState, { type: 'ADD_REQUEST', payload: req });
  expect(next.requests[0]).toEqual(req);
});

test('APPROVE sets status to approved', () => {
  const state = { requests: [{ id: 'r1', status: 'pending' }, { id: 'r2', status: 'pending' }] };
  const next = timeOffReducer(state, { type: 'APPROVE', payload: 'r1' });
  expect(next.requests.find(r => r.id === 'r1').status).toBe('approved');
});

test('REJECT sets status to rejected', () => {
  const state = { requests: [{ id: 'r1', status: 'pending' }] };
  const next = timeOffReducer(state, { type: 'REJECT', payload: 'r1' });
  expect(next.requests.find(r => r.id === 'r1').status).toBe('rejected');
});
