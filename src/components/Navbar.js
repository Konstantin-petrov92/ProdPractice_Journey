// Компонент навигационной панели
// Отображает меню навигации и информацию о текущем пользователе
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  // Получаем данные о пользователе и функцию выхода из контекста
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Обработчик выхода из системы
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Логотип и название приложения */}
        <Link to="/" className="navbar-logo">
          🌍 Дневник путешествий
        </Link>

        {/* Меню навигации */}
        <div className="navbar-menu">
          <Link to="/" className="navbar-link">
            Главная
          </Link>
          
          {/* Если пользователь авторизован, показываем дополнительные ссылки */}
          {user ? (
            <>
              <Link to="/create-post" className="navbar-link">
                Создать пост
              </Link>
              <Link to="/profile" className="navbar-link">
                Профиль
              </Link>
              <div className="navbar-user">
                <span className="navbar-username">{user.name}</span>
                <button onClick={handleLogout} className="navbar-logout">
                  Выйти
                </button>
              </div>
            </>
          ) : (
            // Если пользователь не авторизован, показываем ссылки на вход и регистрацию
            <>
              <Link to="/login" className="navbar-link">
                Вход
              </Link>
              <Link to="/register" className="navbar-link navbar-link-primary">
                Регистрация
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


