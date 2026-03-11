// Точка входа в приложение
// Импортируем необходимые модули React и ReactDOM
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Получаем корневой элемент DOM и создаем корень React
const root = ReactDOM.createRoot(document.getElementById('root'));

// Рендерим главный компонент App в корневой элемент
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


