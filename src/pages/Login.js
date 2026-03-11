// Страница входа в систему
// Позволяет пользователю войти в свой аккаунт
import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Auth.css';

const Login = () => {
  // Состояния для полей формы
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Получаем функцию входа из контекста
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    try {
      // Получаем список зарегистрированных пользователей из localStorage
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      // Ищем пользователя с указанным именем и паролем
      const user = users.find(
        u => u.name === name && u.password === password
      );

      if (user) {
        // Если пользователь найден, выполняем вход
        login(user);
        navigate('/');
      } else {
        // Если пользователь не найден, показываем ошибку
        setError('Неверное имя или пароль');
      }
    } catch (error) {
      setError('Произошла ошибка при входе');
      console.error('Ошибка входа:', error);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Вход в систему</h2>
        
        {/* Отображение ошибки, если она есть */}
        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Поле для ввода имени */}
          <div className="auth-field">
            <label htmlFor="name">Имя:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Введите ваше имя"
            />
          </div>

          {/* Поле для ввода пароля */}
          <div className="auth-field">
            <label htmlFor="password">Пароль:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Введите ваш пароль"
            />
          </div>

          {/* Кнопка отправки формы */}
          <button type="submit" className="auth-button">
            Войти
          </button>
        </form>

        {/* Ссылка на страницу регистрации */}
        <p className="auth-link-text">
          Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;


