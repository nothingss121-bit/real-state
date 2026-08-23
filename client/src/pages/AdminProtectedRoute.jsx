import { Navigate, Outlet } from 'react-router-dom';

export default function AdminProtectedRoute() {
  const isAdminAuth = localStorage.getItem('isAdminLoggedIn') === 'true';
  return isAdminAuth ? <Outlet /> : <Navigate to="/admin-login" replace />;
}