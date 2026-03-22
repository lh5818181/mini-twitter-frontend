import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { postsService } from '../services/api';
import '../styles/post.css';

export const PostCard = ({ post }) => {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likesCount || 0);
  const [isLikingLoading, setIsLikingLoading] = useState(false);

  // Formatar data - mostra "18/03/2026" se > 24hrs, senão mostra "há 2h"
  function getTimeDisplay(date) {
    const createdAt = new Date(date);
    const seconds = Math.floor((new Date() - createdAt) / 1000);
    
    // Se passou de 24 horas, mostra data completa
    if (seconds >= 86400) {
      return createdAt.toLocaleDateString('pt-BR');
    }
    
    // Senão, mostra tempo relativo
    if (seconds < 60) return 'agora';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `há ${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `há ${hours}h`;
  }

  // ✅ FUNÇÃO: Processar markdown bold (**texto**)
  const renderContent = (content) => {
    // Regex para encontrar **texto**
    const parts = content.split(/(\*\*[^*]+\*\*)/g);
    
    return parts.map((part, index) => {
      // Se parte começa e termina com **, é negrito
      if (part.startsWith('**') && part.endsWith('**')) {
        // Remove os ** e renderiza como <strong>
        const boldText = part.slice(2, -2);
        return <strong key={index}>{boldText}</strong>;
      }
      // Senão, renderiza como texto normal
      return <span key={index}>{part}</span>;
    });
  };

  const handleLike = async () => {
    setIsLikingLoading(true);
    try {
      await postsService.like(post.id);
      setIsLiked(!isLiked);
      setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
    } catch (error) {
      console.error('Erro ao dar like:', error);
    } finally {
      setIsLikingLoading(false);
    }
  };

  return (
    <div className="post-card">
      {/* Header do post */}
      <div className="post-header">
        <div className="post-author-info">
          <div className="author-details">
            <div className="author-name-row">
              <h3 className="author-name">{post.authorName}</h3>
              <span className="author-handle">@{post.authorName?.toLowerCase().replace(/\s+/g, '')}</span>
              <span className="post-time-separator">·</span>
              <span className="post-time">{getTimeDisplay(post.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo do post - com markdown processado */}
      <p className="post-content">{renderContent(post.content)}</p>

      {post.image && (
        <img src={post.image} alt="Post image" className="post-image" loading="lazy" />
      )}

      {/* Rodapé do post com like */}
      <div className="post-footer">
        {likesCount > 0 ? (
          <button
            className={`like-btn ${isLiked ? 'liked' : ''}`}
            onClick={handleLike}
            disabled={isLikingLoading || !user}
            title={user ? 'Dar like' : 'Faça login para dar like'}
          >
            <img 
              src="/public/heart.png" 
              alt="Like" 
              className={`like-icon ${isLiked ? 'liked' : ''}`}
            />
            <span className="like-count">{likesCount}</span>
          </button>
        ) : (
          <button
            className={`like-btn ${isLiked ? 'liked' : ''}`}
            onClick={handleLike}
            disabled={isLikingLoading || !user}
            title={user ? 'Dar like' : 'Faça login para dar like'}
          >
            <img 
              src="/public/heart.png" 
              alt="Like" 
              className={`like-icon ${isLiked ? 'liked' : ''}`}
            />
          </button>
        )}
      </div>
    </div>
  );
};