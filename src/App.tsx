import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate } from
'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { Toaster } from 'sonner';
import { theme } from './theme';
import { AppShell } from './components/AppShell';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { DispatchWizard } from './pages/DispatchWizard';
import { Tracking } from './pages/Tracking';
import { Receiving } from './pages/Receiving';
import { Placeholder } from './pages/Placeholder';
import { useScreenInit } from './useScreenInit.js';
export function App() {
  const screenInit = useScreenInit();
  const [isAuthenticated, setIsAuthenticated] = useState(
    screenInit?.authenticated ?? false
  );
  const [userRole, setUserRole] = useState('Super Admin');
  const handleLogin = (role: string) => {
    setUserRole(role);
    setIsAuthenticated(true);
  };
  const handleLogout = () => {
    setIsAuthenticated(false);
  };
  if (!isAuthenticated) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Toaster position="top-right" richColors />
        <Login onLogin={handleLogin} />
      </ThemeProvider>);

  }
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Toaster position="top-right" richColors />
      <Router>
        <AppShell
          userRole={userRole}
          onLogout={handleLogout}
          onRoleChange={setUserRole}>
          
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dispatch" element={<DispatchWizard />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/receiving" element={<Receiving />} />
            <Route path="/inventory" element={<Placeholder />} />
            <Route path="/scanner" element={<Placeholder />} />
            <Route path="/reports" element={<Placeholder />} />
            <Route path="/settings" element={<Placeholder />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AppShell>
      </Router>
    </ThemeProvider>);

}