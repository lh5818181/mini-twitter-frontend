import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AuthProvider } from '../../context/AuthContext';
import PostCard from '../PostCard';
 
describe('PostCard Component', () => {
  const mockPost = {
    id: '1',
    author: {
      name: 'John Doe',
      username: 'johndoe'
    },
    content: 'Hello **world**',
    likesCount: 5,
    isLiked: false,
    createdAt: new Date().toISOString(),
    image: null
  };
 
  const mockUser = {
    id: '1',
    name: 'Test User',
    email: 'test@example.com'
  };
 
  beforeEach(() => {
    vi.clearAllMocks();
  });
 
  it('deve renderizar o PostCard com os dados corretos', () => {
    render(
      <AuthProvider>
        <PostCard post={mockPost} />
      </AuthProvider>
    );
 
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('@johndoe')).toBeInTheDocument();
  });
 
  it('deve renderizar o conteúdo com negrito', () => {
    render(
      <AuthProvider>
        <PostCard post={mockPost} />
      </AuthProvider>
    );
 
    const content = screen.getByText(/Hello/);
    expect(content).toBeInTheDocument();
  });
 
  it('deve exibir contagem de likes quando maior que 0', () => {
    const postComLikes = { ...mockPost, likesCount: 10 };
 
    render(
      <AuthProvider>
        <PostCard post={postComLikes} />
      </AuthProvider>
    );
 
    expect(screen.getByText('10')).toBeInTheDocument();
  });
 
  it('não deve exibir contagem de likes quando for 0', () => {
    const postSemLikes = { ...mockPost, likesCount: 0 };
 
    render(
      <AuthProvider>
        <PostCard post={postSemLikes} />
      </AuthProvider>
    );
 
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });
 
  it('deve mostrar data relativa para posts recentes', () => {
    const dataRecente = new Date(Date.now() - 30 * 60000).toISOString(); // 30 minutos atrás
    const postRecente = { ...mockPost, createdAt: dataRecente };
 
    render(
      <AuthProvider>
        <PostCard post={postRecente} />
      </AuthProvider>
    );
 
    // Verifica se contém "minuto" ou similar
    const content = screen.getByText(/minuto|hora/i);
    expect(content).toBeInTheDocument();
  });
 
  it('deve mostrar data completa para posts antigos', () => {
    const dataAntiga = new Date(Date.now() - 2 * 24 * 60 * 60000).toISOString(); // 2 dias atrás
    const postAntigo = { ...mockPost, createdAt: dataAntiga };
 
    render(
      <AuthProvider>
        <PostCard post={postAntigo} />
      </AuthProvider>
    );
 
    // Verifica se contém formato de data
    const dateElements = screen.getAllByText(/\d{1,2}\/\d{1,2}\/\d{4}/);
    expect(dateElements.length).toBeGreaterThan(0);
  });
 
  it('deve renderizar imagem quando presente', () => {
    const postComImagem = {
      ...mockPost,
      image: 'https://example.com/image.jpg'
    };
 
    render(
      <AuthProvider>
        <PostCard post={postComImagem} />
      </AuthProvider>
    );
 
    const img = screen.getByAltText(/imagem/i);
    expect(img).toHaveAttribute('src', 'https://example.com/image.jpg');
  });
 
  it('não deve renderizar imagem quando não presente', () => {
    render(
      <AuthProvider>
        <PostCard post={mockPost} />
      </AuthProvider>
    );
 
    const imgs = screen.queryAllByAltText(/imagem/i);
    expect(imgs.length).toBe(0);
  });
});