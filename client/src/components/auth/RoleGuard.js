import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const RoleGuard = ({ children, allowedRoles, fallbackPath = '/' }) => {
  const { user, isAuthenticated } = useAuth();

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If user role is not in allowed roles, redirect to fallback
  if (!allowedRoles.includes(user?.role)) {
    return <Navigate to={fallbackPath} replace />;
  }

  return children;
};

export default RoleGuard;
