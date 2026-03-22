import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';
 
export const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
 
  const navigate = useNavigate();
  const { register, login } = useAuth();
 
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
 
    if (!name || !email || !password) {
      setError('Todos os campos são obrigatórios');
      return;
    }
 
    if (name.length < 2) {
      setError('Nome deve ter no mínimo 2 caracteres');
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
      await register(name, email, password);
      await login(email, password);
      navigate('/');
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Erro ao registrar';
      if (errorMsg.includes('já cadastrado')) {
        setError('Email já cadastrado. Tente outro ou faça login.');
      } else {
        setError(errorMsg);
      }
    } finally {
      setIsLoading(false);
    }
  };
 
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Mini Twitter</h1>
 
        <div className="auth-tabs">
          <Link to="/login" className="auth-tab">Login</Link>
          <a href="/register" className="auth-tab active">Cadastrar</a>
        </div>
 
        <div className="auth-header">
          <h2>Olá, vamos começar!</h2>
          <p>Por favor, insira os dados solicitados para fazer cadastro.</p>
        </div>
 
        {error && (
          <div className="error-message">
            <span>{error}</span>
            <button onClick={() => setError('')} className="error-close">✕</button>
          </div>
        )}
 
       <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Nome</label>
            <div className="input-wrapper">
              <input
                type="text"
                id="name"
                placeholder="Insira o seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isLoading}
              />
              <img 
                src="/public/profile.png" 
                alt="User icon" 
                className="input-icon-img"
              />
            </div>
          </div>
 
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
          Termos de Serviço e Política de Privacidade.
        </p>
      </div>
    </div>
  );
};
 