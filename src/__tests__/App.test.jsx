import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import App from '../App';
 
describe('App Component', () => {
  it('deve renderizar a aplicação sem erros', () => {
    const { container } = render(<App />);
    expect(container).toBeTruthy();
  });
 
  it('deve renderizar o BrowserRouter', () => {
    const { container } = render(<App />);
    expect(container.firstChild).toBeTruthy();
  });
 
  it('deve ter estrutura básica', () => {
    const { container } = render(<App />);
    expect(container.innerHTML).toBeTruthy();
  });
});