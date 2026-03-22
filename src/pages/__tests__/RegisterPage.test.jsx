import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext';
import RegisterPage from '../RegisterPage';
 
describe('RegisterPage Component', () => {
  const renderWithRouter = (component) => {
    return render(
      <BrowserRouter>
        <AuthProvider>
          {component}
        </AuthProvider>
      </BrowserRouter>
    );
  };
 
  beforeEach(() => {
    vi.clearAllMocks();
  });
 
  it('deve renderizar formulário de registro', () => {
    renderWithRouter(<RegisterPage />);
 
    expect(screen.getByText(/criar conta|registre-se/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/nome/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
  });
 
  it('deve validar nome mínimo', () => {
    renderWithRouter(<RegisterPage />);
 
    const nomeInput = screen.getByPlaceholderText(/nome/i);
    fireEvent.change(nomeInput, { target: { value: 'AB' } });
 
    const button = screen.getByRole('button', { name: /registrar|criar/i });
    fireEvent.click(button);
 
    expect(screen.getByText(/mínimo 3 caracteres/i)).toBeInTheDocument();
  });
 
  it('deve validar senha mínima', () => {
    renderWithRouter(<RegisterPage />);
 
    const senhaInput = screen.getByPlaceholderText(/^senha/i);
    fireEvent.change(senhaInput, { target: { value: '123' } });
 
    const button = screen.getByRole('button', { name: /registrar|criar/i });
    fireEvent.click(button);
 
    expect(screen.getByText(/mínimo 6 caracteres/i)).toBeInTheDocument();
  });
 
  it('deve validar confirmação de senha', () => {
    renderWithRouter(<RegisterPage />);
 
    const senhaInput = screen.getByPlaceholderText(/^senha/i);
    const confirmInput = screen.getByPlaceholderText(/confirmar/i);
 
    fireEvent.change(senhaInput, { target: { value: 'password123' } });
    fireEvent.change(confirmInput, { target: { value: 'password456' } });
 
    const button = screen.getByRole('button', { name: /registrar|criar/i });
    fireEvent.click(button);
 
    expect(screen.getByText(/senhas não coincidem/i)).toBeInTheDocument();
  });
 
  it('deve ter link para página de login', () => {
    renderWithRouter(<RegisterPage />);
 
    const linkLogin = screen.getByRole('link', { name: /login|entrar/i });
    expect(linkLogin).toHaveAttribute('href', '/login');
  });
});
 