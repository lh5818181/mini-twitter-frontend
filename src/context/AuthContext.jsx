import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';
 
const AuthContext = createContext(null);
 
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      // eslint-disable-next-line no-unused-vars
      } catch (e) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setIsLoading(false);
  }, []);
 
  const login = async (email, password) => {
    setError(null);
    try {
      const response = await authService.login(email, password);
      const { token, user: userData } = response.data;
      authService.setToken(token, userData);
      setUser(userData);
      return userData;
    } catch (err) {
      const message = err.response?.data?.error || 'Erro ao fazer login';
      setError(message);
      throw err;
    }
  };
 
  const register = async (name, email, password) => {
    setError(null);
    try {
      const response = await authService.register(name, email, password);
      return response.data;
    } catch (err) {
      const message = err.response?.data?.error || 'Erro ao registrar';
      setError(message);
      throw err;
    }
  };
 
  const logout = async () => {
    setError(null);
    try {
      await authService.logout();
    } catch (err) {
      console.error('Erro ao fazer logout:', err);
    } finally {
      authService.clearAuth();
      setUser(null);
    }
  };
 
  const isAuthenticated = !!user;
 
  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      isLoading,
      error,
      login,
      register,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};
 
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
};