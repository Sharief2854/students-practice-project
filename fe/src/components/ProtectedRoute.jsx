import { Navigate } from 'react-router-dom';

// Guard component: allows access only if a JWT token exists in localStorage
export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
