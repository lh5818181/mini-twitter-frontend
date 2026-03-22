import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext';
import LoginPage from '../LoginPage';
 
describe('LoginPage Component', () => {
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
 
  it('deve renderizar o formulário de login', () => {
    renderWithRouter(<LoginPage />);
 
    expect(screen.getByText(/login/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/senha/i)).toBeInTheDocument();
  });
 
  it('deve validar email inválido', () => {
    renderWithRouter(<LoginPage />);
 
    const emailInput = screen.getByPlaceholderText(/email/i);
    fireEvent.change(emailInput, { target: { value: 'email-invalido' } });
 
    const button = screen.getByRole('button', { name: /entrar/i });
    fireEvent.click(button);
 
    expect(screen.getByText(/email inválido/i)).toBeInTheDocument();
  });
 
  it('deve exigir senha', () => {
    renderWithRouter(<LoginPage />);
 
    const emailInput = screen.getByPlaceholderText(/email/i);
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
 
    const button = screen.getByRole('button', { name: /entrar/i });
    fireEvent.click(button);
 
    expect(screen.getByText(/senha obrigatória/i)).toBeInTheDocument();
  });
 
  it('deve desabilitar botão durante submissão', async () => {
    renderWithRouter(<LoginPage />);
 
    const emailInput = screen.getByPlaceholderText(/email/i);
    const senhaInput = screen.getByPlaceholderText(/senha/i);
    const button = screen.getByRole('button', { name: /entrar/i });
 
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(senhaInput, { target: { value: 'password123' } });
    fireEvent.click(button);
 
    await waitFor(() => {
      expect(button).toBeDisabled();
    });
  });
 
  it('deve ter link para página de registro', () => {
    renderWithRouter(<LoginPage />);
 
    const linkRegistro = screen.getByRole('link', { name: /registre-se/i });
    expect(linkRegistro).toHaveAttribute('href', '/register');
  });
});