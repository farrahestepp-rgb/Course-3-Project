import React, { createContext, useEffect, useState } from 'react';
import * as api from '../services/api';

export const AuthContext = createContext();

const USERS_KEY = 'hr:users';
const CURRENT_KEY = 'hr:currentUser';

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  const defaults = [
    { id: 'u-hr', name: 'HR Admin', email: 'hr@example.com', password: 'password', role: 'hr' },
    { id: 'u-alice', name: 'Alice Johnson', email: 'alice@example.com', password: 'password', role: 'employee' }
  ];
  localStorage.setItem(USERS_KEY, JSON.stringify(defaults));
  return defaults;
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => loadUsers());
  const [currentUser, setCurrentUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CURRENT_KEY)); } catch { return null }
  });

  useEffect(() => {
    try { localStorage.setItem(USERS_KEY, JSON.stringify(users)); } catch {}
  }, [users]);

  useEffect(() => {
    try { localStorage.setItem(CURRENT_KEY, JSON.stringify(currentUser)); } catch {}
  }, [currentUser]);

  const login = (email, password) => {
    const u = users.find(x => x.email === email && x.password === password);
    if (u) {
      setCurrentUser(u);
      return u;
    }
    throw new Error('Invalid credentials');
  };

  const logout = () => setCurrentUser(null);

  const signup = async ({ name, email, password, title }) => {
    if (users.some(u => u.email === email)) throw new Error('Email already in use');
    const newUser = { id: 'u-' + Date.now(), name, email, password, role: 'employee' };
    setUsers(prev => [newUser, ...prev]);
    // create employee profile as well
    await api.createEmployee({ id: 'e-' + Date.now(), name, email, title: title || 'Employee', personal: {} });
    setCurrentUser(newUser);
    return newUser;
  };

  return (
    <AuthContext.Provider value={{ users, currentUser, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
}
