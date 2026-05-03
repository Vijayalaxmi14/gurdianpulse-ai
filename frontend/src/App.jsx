import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import ChildDashboard from './pages/ChildDashboard';
import ParentView from './pages/ParentView';

// Simple Protected Route
const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));
  
  if (!token) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  
  return children;
};

function App() {
  return (
    <Router>
      <div className="bg-[#0a0f1e] min-h-screen font-sans selection:bg-cyan-500/30 selection:text-cyan-400">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route 
            path="/child-dashboard" 
            element={
              <ProtectedRoute role="child">
                <ChildDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/parent-dashboard" 
            element={
              <ProtectedRoute role="parent">
                <ParentView />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
