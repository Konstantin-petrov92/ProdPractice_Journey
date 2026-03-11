// Компонент для защиты маршрутов
// Перенаправляет неавторизованных пользователей на страницу входа
import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// Компонент-обертка для защищенных маршрутов
const PrivateRoute = ({ children }) => {
  // Получаем данные о текущем пользователе из контекста
  const { user } = useContext(AuthContext);

  // Если пользователь не авторизован, перенаправляем на страницу входа
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Если пользователь авторизован, отображаем защищенный контент
  return children;
};

export default PrivateRoute;


