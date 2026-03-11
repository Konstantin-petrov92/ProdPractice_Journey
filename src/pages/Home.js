// Главная страница приложения
// Отображает список всех постов о путешествиях
import React, { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';
import './Home.css';

const Home = () => {
  // Состояние для хранения всех постов
  const [posts, setPosts] = useState([]);
  // Состояние загрузки
  const [loading, setLoading] = useState(true);

  // При загрузке компонента получаем все посты из localStorage
  useEffect(() => {
    try {
      // Получаем посты из localStorage
      const savedPosts = JSON.parse(localStorage.getItem('posts') || '[]');
      // Сортируем по дате создания (новые первыми)
      savedPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setPosts(savedPosts);
    } catch (error) {
      console.error('Ошибка при загрузке постов:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Обновляем список постов при изменении данных в localStorage
  // (используем событие storage для синхронизации между вкладками)
  useEffect(() => {
    const handleStorageChange = () => {
      try {
        const savedPosts = JSON.parse(localStorage.getItem('posts') || '[]');
        savedPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setPosts(savedPosts);
      } catch (error) {
        console.error('Ошибка при обновлении постов:', error);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  if (loading) {
    return (
      <div className="home-container">
        <div className="loading">Загрузка постов...</div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Дневник путешествий</h1>
        <p className="home-subtitle">Делитесь своими впечатлениями о путешествиях</p>
      </div>

      {/* Список постов */}
      {posts.length > 0 ? (
        <div className="posts-grid">
          {posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="no-posts">
          <p>Пока нет постов. Станьте первым, кто поделится своим путешествием!</p>
        </div>
      )}
    </div>
  );
};

export default Home;


