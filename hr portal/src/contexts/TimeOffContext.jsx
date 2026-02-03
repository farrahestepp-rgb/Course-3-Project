import React, { createContext, useEffect, useReducer } from 'react';
import { timeOffReducer, initialState } from '../stores/timeOffReducer';
import * as api from '../services/api';

export const TimeOffContext = createContext();

export function TimeOffProvider({ children }) {
  const [state, dispatch] = useReducer(timeOffReducer, initialState);

  useEffect(() => {
    api.getRequests().then(list => dispatch({ type: 'LOAD', payload: list }));
  }, []);

  const addRequest = async (req) => {
    const saved = await api.createRequest(req);
    dispatch({ type: 'ADD_REQUEST', payload: saved });
  };

  const approveRequest = async (id) => {
    await api.updateRequestStatus(id, 'approved');
    dispatch({ type: 'APPROVE', payload: id });
  };

  const rejectRequest = async (id) => {
    await api.updateRequestStatus(id, 'rejected');
    dispatch({ type: 'REJECT', payload: id });
  };

  return (
    <TimeOffContext.Provider value={{ state, addRequest, approveRequest, rejectRequest }}>
      {children}
    </TimeOffContext.Provider>
  );
}
