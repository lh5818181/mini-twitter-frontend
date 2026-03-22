import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/loading.css';
 
export const PrivateRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
 
  if (isLoading) {
    return (
      <div className="loading-fullscreen">
        <div className="spinner"></div>
        <p>Carregando...</p>
      </div>
    );
  }
 
  return isAuthenticated ? children : <Navigate to="/login" />;
};
 
export const PublicRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
 
  if (isLoading) {
    return (
      <div className="loading-fullscreen">
        <div className="spinner"></div>
        <p>Carregando...</p>
      </div>
    );
  }
 
  return !isAuthenticated ? children : <Navigate to="/" />;
};