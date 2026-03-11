// Страница регистрации нового пользователя
// Позволяет создать новый аккаунт в системе
import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Auth.css';

const Register = () => {
  // Состояния для полей формы регистрации
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  // Получаем функцию регистрации из контекста
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  // Обработчик отправки формы регистрации
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Валидация: проверяем, что пароли совпадают
    if (password !== confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }

    // Валидация: проверяем минимальную длину пароля
    if (password.length < 6) {
      setError('Пароль должен содержать не менее 6 символов');
      return;
    }

    try {
      // Создаем объект нового пользователя
      const userData = {
        id: Date.now().toString(), // Генерируем уникальный ID
        name,
        password // В реальном приложении пароль должен быть захеширован
      };

      // Регистрируем пользователя
      register(userData);
      navigate('/');
    } catch (error) {
      setError(error.message || 'Произошла ошибка при регистрации');
      console.error('Ошибка регистрации:', error);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Регистрация</h2>
        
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
              placeholder="Введите пароль (минимум 6 символов)"
              minLength={6}
            />
          </div>

          {/* Поле для подтверждения пароля */}
          <div className="auth-field">
            <label htmlFor="confirmPassword">Подтвердите пароль:</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="Повторите пароль"
            />
          </div>

          {/* Кнопка отправки формы */}
          <button type="submit" className="auth-button">
            Зарегистрироваться
          </button>
        </form>

        {/* Ссылка на страницу входа */}
        <p className="auth-link-text">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;


