// Компонент карточки поста
// Отображает информацию о посте о путешествии в виде карточки
import React from 'react';
import './PostCard.css';

const PostCard = ({ post }) => {
  // Форматируем дату создания поста
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Форматируем стоимость (если указана)
  const formatCost = (cost) => {
    if (!cost) return 'Не указана';
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0
    }).format(cost);
  };

  // Вычисляем среднюю оценку
  const getAverageRating = () => {
    const ratings = post.ratings;
    const sum = ratings.transport + ratings.safety + ratings.population + ratings.vegetation;
    return (sum / 4).toFixed(1);
  };

  return (
    <div className="post-card">
      {/* Изображение поста (если есть) */}
      {post.image && (
        <div className="post-image">
          <img src={post.image} alt={post.title} />
        </div>
      )}

      {/* Основное содержимое карточки */}
      <div className="post-content">
        {/* Заголовок поста */}
        <h3 className="post-title">{post.title}</h3>

        {/* Местоположение */}
        <div className="post-location">
          <span className="location-icon">📍</span>
          <span>{post.location}</span>
        </div>

        {/* Описание поста (обрезаем до 150 символов) */}
        <p className="post-description">
          {post.description.length > 150
            ? `${post.description.substring(0, 150)}...`
            : post.description}
        </p>

        {/* Стоимость путешествия */}
        <div className="post-cost">
          <strong>Стоимость:</strong> {formatCost(post.cost)}
        </div>

        {/* Оценки удобства */}
        <div className="post-ratings">
          <div className="ratings-header">
            <strong>Оценки удобства:</strong>
            <span className="average-rating">Средняя: {getAverageRating()}/10</span>
          </div>
          <div className="ratings-grid">
            <div className="rating-item">
              <span className="rating-label">🚗 Передвижение:</span>
              <span className="rating-value">{post.ratings.transport}/10</span>
            </div>
            <div className="rating-item">
              <span className="rating-label">🛡️ Безопасность:</span>
              <span className="rating-value">{post.ratings.safety}/10</span>
            </div>
            <div className="rating-item">
              <span className="rating-label">👥 Населенность:</span>
              <span className="rating-value">{post.ratings.population}/10</span>
            </div>
            <div className="rating-item">
              <span className="rating-label">🌳 Растительность:</span>
              <span className="rating-value">{post.ratings.vegetation}/10</span>
            </div>
          </div>
        </div>

        {/* Информация об авторе и дате */}
        <div className="post-footer">
          <div className="post-author">
            <span className="author-icon">👤</span>
            <span>{post.authorName}</span>
          </div>
          <div className="post-date">
            {formatDate(post.createdAt)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;


