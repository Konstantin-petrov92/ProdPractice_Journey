// Страница профиля пользователя
// Отображает информацию о пользователе и его посты
import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import './Profile.css';

const Profile = () => {
  // Получаем данные текущего пользователя из контекста
  const { user } = useContext(AuthContext);
  // Состояние для хранения постов пользователя
  const [userPosts, setUserPosts] = useState([]);

  // При загрузке компонента получаем все посты пользователя
  useEffect(() => {
    if (user) {
      // Получаем все посты из localStorage
      const allPosts = JSON.parse(localStorage.getItem('posts') || '[]');
      // Фильтруем посты, оставляя только те, которые принадлежат текущему пользователю
      const posts = allPosts.filter(post => post.authorId === user.id);
      // Сортируем по дате создания (новые первыми)
      posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setUserPosts(posts);
    }
  }, [user]);

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Профиль пользователя</h1>
      </div>

      {/* Информация о пользователе */}
      <div className="profile-info">
        <div className="profile-avatar">
          <span className="avatar-icon">👤</span>
        </div>
        <div className="profile-details">
          <h2>{user?.name}</h2>
        </div>
      </div>

      {/* Статистика пользователя */}
      <div className="profile-stats">
        <div className="stat-item">
          <span className="stat-value">{userPosts.length}</span>
          <span className="stat-label">Постов</span>
        </div>
      </div>

      {/* Список постов пользователя */}
      <div className="profile-posts">
        <h3>Мои посты</h3>
        {userPosts.length > 0 ? (
          <div className="posts-grid">
            {userPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="no-posts">
            <p>У вас пока нет постов. Создайте свой первый пост о путешествии!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;


