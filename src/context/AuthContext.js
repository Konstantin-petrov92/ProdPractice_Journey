// Контекст аутентификации
// Управляет состоянием авторизации пользователя во всем приложении
import React, { createContext, useState, useEffect } from 'react';

// Создаем контекст для аутентификации
export const AuthContext = createContext();

// Провайдер контекста аутентификации
export const AuthProvider = ({ children }) => {
  // Состояние текущего пользователя
  const [user, setUser] = useState(null);
  // Состояние загрузки (для проверки данных из localStorage)
  const [loading, setLoading] = useState(true);

  // При монтировании компонента проверяем, есть ли сохраненный пользователь
  useEffect(() => {
    // Получаем данные пользователя из localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Ошибка при загрузке пользователя:', error);
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  // Функция входа пользователя
  const login = (userData) => {
    setUser(userData);
    // Сохраняем данные пользователя в localStorage для сохранения сессии
    localStorage.setItem('user', JSON.stringify(userData));
  };

  // Функция выхода пользователя
  const logout = () => {
    setUser(null);
    // Удаляем данные пользователя из localStorage
    localStorage.removeItem('user');
  };

  // Функция регистрации нового пользователя
  const register = (userData) => {
    // Получаем список существующих пользователей
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Проверяем, не существует ли уже пользователь с таким именем
    const existingUser = users.find(u => u.name === userData.name);
    if (existingUser) {
      throw new Error('Пользователь с таким именем уже существует');
    }

    // Добавляем нового пользователя
    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Автоматически входим после регистрации
    login(userData);
  };

  // Значение контекста, которое будет доступно всем дочерним компонентам
  const value = {
    user,
    login,
    logout,
    register,
    loading
  };

  // Показываем загрузку, пока проверяем данные пользователя
  if (loading) {
    return <div>Загрузка...</div>;
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};


