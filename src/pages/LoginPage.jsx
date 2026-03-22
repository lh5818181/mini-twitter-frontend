import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';
 
export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
 
  const navigate = useNavigate();
  const { login } = useAuth();
 
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
 
    if (!email || !password) {
      setError('Email e senha são obrigatórios');
      return;
    }
 
    if (!validateEmail(email)) {
      setError('Email inválido');
      return;
    }
 
    if (password.length < 4) {
      setError('Senha deve ter no mínimo 4 caracteres');
      return;
    }
 
    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao fazer login');
    } finally {
      setIsLoading(false);
    }
  };
 
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Mini Twitter</h1>
 
        <div className="auth-tabs">
          <a href="/login" className="auth-tab active">Login</a>
          <Link to="/register" className="auth-tab">Cadastrar</Link>
        </div>
 
        <div className="auth-header">
          <h2>Olá, de novo!</h2>
          <p>Por favor, insira seus dados para fazer login.</p>
        </div>
 
        {error && (
          <div className="error-message">
            <span>{error}</span>
            <button onClick={() => setError('')} className="error-close">✕</button>
          </div>
        )}
 
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">E-mail</label>
            <div className="input-wrapper">
              <input
                type="email"
                id="email"
                placeholder="Insira o seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
              <img 
                src="/public/sms.png" 
                alt="Email icon" 
                className="input-icon-img"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Senha</label>
            <div className="input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                placeholder="Insira a sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="button"
                className="input-icon-btn"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
              >
                <img 
                  src="/public/eye.png" 
                  alt="Toggle password visibility" 
                  className="input-icon-img-eye"
                />
              </button>
            </div>
          </div>
 
          <button
            type="submit"
            className="submit-btn"
            disabled={isLoading}
          >
            {isLoading ? 'Carregando...' : 'Continuar'}
          </button>
        </form>
 
        <p className="auth-footer">
          Ao clicar em continuar, você concorda com nossos<br />
          <span className="termo-politica">Termos de Serviço</span> e <span className="termo-politica">Política de Privacidade</span>.
        </p>
      </div>
    </div>
  );
};
 