import { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { postsService } from '../services/api';
import { PostCard } from '../components/PostCard';
import { useNavigate } from 'react-router-dom';
import '../styles/timeline.css';

export const TimelinePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [allPosts, setAllPosts] = useState([]);           // ✅ Todos os posts da API
  const [displayedPosts, setDisplayedPosts] = useState([]); // ✅ Posts da página atual
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState('');
  const [isSubmittingPost, setIsSubmittingPost] = useState(false);
  const [isTextareaFocused, setIsTextareaFocused] = useState(false);
  const searchTimeoutRef = useRef(null);
  const textareaRef = useRef(null);

  const POSTS_PER_PAGE = 3;

  // ✅ Função para paginar os posts localmente
  const paginateLocalPosts = useCallback((posts, page) => {
    const startIndex = (page - 1) * POSTS_PER_PAGE;
    const endIndex = startIndex + POSTS_PER_PAGE;
    return posts.slice(startIndex, endIndex);
  }, []);

  // ✅ Buscar posts da API (pega todos)
  const fetchPosts = useCallback(async (search = '') => {
    setIsLoading(true);
    setError('');
    try {
      // API retorna todos os posts (como está agora)
      const response = await postsService.getAll(1, search);
      const { posts: newPosts } = response.data;
      
      console.log(`API retornou: ${newPosts.length} posts`);
      
      // Armazena TODOS os posts
      setAllPosts(newPosts);
      
      // Reseta para página 1
      setCurrentPage(1);
      
      // Mostra os primeiros 3 posts
      const firstPagePosts = paginateLocalPosts(newPosts, 1);
      setDisplayedPosts(firstPagePosts);
    } catch (err) {
      const message = err.response?.data?.error || 'Erro ao carregar posts';
      setError(message);
      console.error('Erro ao buscar posts:', err);
    } finally {
      setIsLoading(false);
    }
  }, [paginateLocalPosts]);

  // Fetch inicial
  useEffect(() => {
    fetchPosts(searchTerm);
  }, []);

  // Debounce de busca
  const handleSearch = (value) => {
    setSearchTerm(value);
    
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      fetchPosts(value);
    }, 500);
  };

  // ✅ FUNÇÃO: Adicionar negrito ao texto selecionado
  const handleBoldText = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = newPostContent.substring(start, end);
    const beforeText = newPostContent.substring(0, start);
    const afterText = newPostContent.substring(end);

    if (selectedText === '') {
      const newText = beforeText + '**texto**' + afterText;
      setNewPostContent(newText);
      setTimeout(() => {
        textarea.selectionStart = start + 2;
        textarea.selectionEnd = start + 7;
        textarea.focus();
      }, 0);
    } else {
      const newText = beforeText + '**' + selectedText + '**' + afterText;
      setNewPostContent(newText);
      setTimeout(() => {
        textarea.selectionStart = start + 2;
        textarea.selectionEnd = end + 2;
        textarea.focus();
      }, 0);
    }
  };

  // ✅ Criar novo post
  const handleSubmitNewPost = async (e) => {
    e.preventDefault();
    setError('');

    if (!newPostContent.trim()) {
      setError('O conteúdo do post é obrigatório');
      return;
    }

    setIsSubmittingPost(true);
    try {
      await postsService.create(
        newPostContent,
        newPostContent,
        newPostImage || null
      );
      
      // Recarrega os posts para mostrar o novo
      fetchPosts(searchTerm);
      
      setNewPostContent('');
      setNewPostImage('');
      setIsTextareaFocused(false);
    } catch (err) {
      const message = err.response?.data?.error || 'Erro ao criar post';
      setError(message);
    } finally {
      setIsSubmittingPost(false);
    }
  };

  // ✅ FUNÇÃO: Mudar página (calcula localmente)
  const handlePageChange = (page) => {
    setCurrentPage(page);
    
    // Pagina os posts localmente
    const newDisplayedPosts = paginateLocalPosts(allPosts, page);
    setDisplayedPosts(newDisplayedPosts);
    
    // Scroll para o topo
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  // ✅ Calcular total de páginas (baseado nos posts locais)
  const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);

  // ✅ FUNÇÃO: Gerar números de paginação visíveis
  const getPaginationNumbers = () => {
    const maxVisible = 3;
    const pages = [];
    
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      
      if (currentPage > maxVisible + 1) {
        pages.push('...');
      }
      
      for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
        if (!pages.includes(i)) {
          pages.push(i);
        }
      }
      
      if (currentPage < totalPages - maxVisible) {
        pages.push('...');
      }
      
      pages.push(totalPages);
    }
    
    return pages;
  };

  // ✅ Handle logout
const handleLogout = async () => {
  await logout();
  navigate('/');
};

  // Anexar imagem
  const handleImageAttach = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setNewPostImage(event.target.result);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  return (
    <div className="timeline-container">
      {/* Header */}
      <header className="timeline-header">
        <div className="header-content">
          <h1 className="timeline-title">Mini Twitter</h1>
          
          <div className="header-search-wrapper">
            <img 
              src="/public/search-normal.png" 
              alt="Search" 
              className="search-icon"
            />
            <input
              type="text"
              className="header-search-input"
              placeholder="Buscar por post..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          <div className="header-actions">
            {user ? (
              <button className="logout-btn" onClick={handleLogout}>
                <img 
                  src="/public/logout.png" 
                  alt="Logout" 
                  className="logout-icon"
                />
              </button>
            ) : (
              <div className="auth-buttons">
                <button 
                  className="login-btn"
                  onClick={() => navigate('/login')}
                >
                  Registrar-se
                </button>
                <button 
                  className="login-btn-primary"
                  onClick={() => navigate('/login')}
                >
                  Login
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="timeline-main">
        <div className="timeline-content">

          {/* Formulário de Novo Post */}
          {user && (
            <form onSubmit={handleSubmitNewPost} className="new-post-form">
              <div className="textarea-container">
                <textarea
                  ref={textareaRef}
                  className="form-textarea-main"
                  placeholder="E aí, o que está rolando?"
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  onFocus={() => setIsTextareaFocused(true)}
                  onBlur={() => {
                    if (!newPostContent.trim()) {
                      setIsTextareaFocused(false);
                    }
                  }}
                  disabled={isSubmittingPost}
                  rows="4"
                />
                
                {isTextareaFocused && (
                  <button
                    type="button"
                    className="bold-btn-inside"
                    disabled={isSubmittingPost}
                    title="Negrito: selecione o texto e clique"
                    onClick={handleBoldText}
                  >
                    <strong>B</strong>
                  </button>
                )}
              </div>

              <div className="form-footer">
                <button
                  type="button"
                  className="image-attach-btn"
                  disabled={isSubmittingPost}
                  title="Anexar imagem"
                  onClick={handleImageAttach}
                >
                  <img 
                    src="/public/gallery.png" 
                    alt="Anexar imagem" 
                    className="gallery-icon"
                  />
                </button>
                
                <button
                  type="submit"
                  className="submit-post-btn"
                  disabled={isSubmittingPost}
                >
                  {isSubmittingPost ? 'Publicando...' : 'Postar'}
                </button>
              </div>
            </form>
          )}

          {/* Mensagens de Erro */}
          {error && (
            <div className="error-banner">
              <span>{error}</span>
              <button onClick={() => setError('')} className="error-banner-close">✕</button>
            </div>
          )}

          {/* Loading */}
          {isLoading && displayedPosts.length === 0 && (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Carregando posts...</p>
            </div>
          )}

          {/* Lista de Posts */}
          {displayedPosts.length > 0 ? (
            <div className="posts-list">
              {displayedPosts.map(post => (
                <PostCard
                  key={post.id}
                  post={post}
                />
              ))}

              {/* ✅ Paginação */}
              {totalPages > 1 && (
                <div className="pagination-container">
                  {/* Seta esquerda */}
                  <button
                    className="pagination-arrow"
                    onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    title="Página anterior"
                  >
                    <img src="/public/Icon - seta esquerda.png" alt="Anterior" />
                  </button>

                  {/* Números de página */}
                  <div className="pagination-numbers">
                    {getPaginationNumbers().map((page, index) => (
                      <button
                        key={index}
                        className={`pagination-number ${page === currentPage ? 'active' : ''} ${page === '...' ? 'ellipsis' : ''}`}
                        onClick={() => {
                          if (page !== '...') {
                            handlePageChange(page);
                          }
                        }}
                        disabled={page === '...'}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  {/* Seta direita */}
                  <button
                    className="pagination-arrow"
                    onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    title="Próxima página"
                  >
                    <img src="/public/Icon - seta direita.png" alt="Próxima" />
                  </button>
                </div>
              )}
            </div>
          ) : !isLoading && (
            <div className="empty-state">
              <p className="empty-icon">📝</p>
              <p className="empty-text">Nenhum post encontrado</p>
              {searchTerm && (
                <button
                  className="clear-search-btn"
                  onClick={() => handleSearch('')}
                >
                  Limpar busca
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      {/* ✅ Footer */}
      <footer className="timeline-footer">
        <div className="footer-content">
          <h2 className="footer-title">Mini Twitter</h2>
        </div>
      </footer>
    </div>
  );
};