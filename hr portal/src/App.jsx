import React from 'react';
import { NavLink, Routes, Route } from 'react-router-dom';
import './App.css';
import './styles/medical.css';

import DashboardPage from './pages/DashboardPage';
import EmployeesPage from './pages/EmployeesPage';
import EmployeesManagePage from './pages/EmployeesManagePage';
import TimeOffPage from './pages/TimeOffPage';
import RequestsPage from './pages/RequestsPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';
import PreviewPage from './pages/PreviewPage';
import ProtectedRoute from './components/ProtectedRoute';
import { useContext } from 'react';
import { AuthContext } from './contexts/AuthContext';

function App() {
  const { currentUser, logout } = useContext(AuthContext);

  return (
    <div className="app-shell">
      <nav className="app-nav">
        <div className="brand">HR Portal</div>
        <NavLink to="/" end className={({isActive}) => isActive ? 'active' : ''}>Dashboard</NavLink>
        <NavLink to="/employees" className={({isActive}) => isActive ? 'active' : ''}>Employees</NavLink>
        <NavLink to="/time-off" className={({isActive}) => isActive ? 'active' : ''}>Time Off</NavLink>
        <NavLink to="/requests" className={({isActive}) => isActive ? 'active' : ''}>Requests</NavLink>
        {currentUser ? (
          <>
            <NavLink to="/profile" className={({isActive}) => isActive ? 'active' : ''}>{currentUser.name}</NavLink>
            <NavLink to="/preview" className={({isActive}) => isActive ? 'active' : ''}>Preview</NavLink>
            <button className="btn" onClick={logout}>Sign out</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={({isActive}) => isActive ? 'active' : ''}>Login</NavLink>
            <NavLink to="/signup" className={({isActive}) => isActive ? 'active' : ''}>Sign up</NavLink>
          </>
        )}
      </nav>

      <main>
        <div className="card">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/employees/manage" element={<ProtectedRoute roles={["hr"]}><EmployeesManagePage /></ProtectedRoute>} />
            <Route path="/time-off" element={<TimeOffPage />} />
            <Route path="/requests" element={<ProtectedRoute roles={["hr"]}><RequestsPage /></ProtectedRoute>} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/preview" element={<ProtectedRoute><PreviewPage /></ProtectedRoute>} />
            <Route path="*" element={<div>Not Found</div>} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App
