// Главный компонент приложения
// Управляет роутингом и предоставляет контекст аутентификации всем дочерним компонентам
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import CreatePost from './pages/CreatePost';
import PrivateRoute from './components/PrivateRoute';
import './App.css';

function App() {
  return (
    // AuthProvider оборачивает все приложение для предоставления контекста аутентификации
    <AuthProvider>
      <Router>
        <div className="App">
          {/* Навигационная панель отображается на всех страницах */}
          <Navbar />
          <main className="main-content">
            {/* Определение маршрутов приложения */}
            <Routes>
              {/* Публичные маршруты */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Защищенные маршруты (требуют авторизации) */}
              <Route 
                path="/profile" 
                element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/create-post" 
                element={
                  <PrivateRoute>
                    <CreatePost />
                  </PrivateRoute>
                } 
              />
              
              {/* Редирект на главную для несуществующих маршрутов */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;


