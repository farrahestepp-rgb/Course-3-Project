import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function ProtectedRoute({ children, roles = [] }) {
  const { currentUser } = useContext(AuthContext);
  if (!currentUser) return <Navigate to="/login" replace />;
  if (roles.length && !roles.includes(currentUser.role)) return <Navigate to="/" replace />;
  return children;
}
