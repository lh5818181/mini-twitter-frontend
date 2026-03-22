import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';
 
describe('App Component', () => {
  it('deve renderizar o componente App', () => {
    render(<App />);
 
    expect(screen.getByText(/mini twitter/i)).toBeInTheDocument();
  });
 
  it('deve ter rotas configuradas', () => {
    render(<App />);
 
    // Verifica se há elementos de roteamento
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});
 
// vitest.config.js (arquivo de configuração)
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';
 
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: [],
    css: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/__tests__/',
      ]
    }
  },
  resolve: {
    alias: {
      // eslint-disable-next-line no-undef
      '@': path.resolve(__dirname, './src'),
    },
  },
});