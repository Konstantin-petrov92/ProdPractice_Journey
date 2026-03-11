// Страница создания нового поста о путешествии
// Позволяет пользователю создать пост с изображением, стоимостью и оценками
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './CreatePost.css';

const CreatePost = () => {
  // Получаем данные текущего пользователя из контекста
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Состояния для полей формы создания поста
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [cost, setCost] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  
  // Состояния для оценок удобства
  const [transportRating, setTransportRating] = useState(5);
  const [safetyRating, setSafetyRating] = useState(5);
  const [populationRating, setPopulationRating] = useState(5);
  const [vegetationRating, setVegetationRating] = useState(5);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Обработчик выбора изображения
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Проверяем тип файла
      if (!file.type.startsWith('image/')) {
        setError('Пожалуйста, выберите файл изображения');
        return;
      }

      // Проверяем размер файла (максимум 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Размер изображения не должен превышать 5MB');
        return;
      }

      setImage(file);
      setError('');

      // Создаем превью изображения
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Валидация обязательных полей
    if (!title.trim() || !description.trim() || !location.trim()) {
      setError('Пожалуйста, заполните все обязательные поля');
      return;
    }

    try {
      // Получаем существующие посты из localStorage
      const posts = JSON.parse(localStorage.getItem('posts') || '[]');

      // Конвертируем изображение в base64 для хранения
      let imageBase64 = null;
      if (imagePreview) {
        imageBase64 = imagePreview;
      }

      // Создаем новый пост
      const newPost = {
        id: Date.now().toString(),
        title: title.trim(),
        description: description.trim(),
        location: location.trim(),
        cost: cost ? parseFloat(cost) : null,
        image: imageBase64,
        ratings: {
          transport: transportRating,
          safety: safetyRating,
          population: populationRating,
          vegetation: vegetationRating
        },
        authorId: user.id,
        authorName: user.name,
        createdAt: new Date().toISOString()
      };

      // Добавляем новый пост в список
      posts.push(newPost);
      localStorage.setItem('posts', JSON.stringify(posts));

      setSuccess('Пост успешно создан!');
      
      // Очищаем форму
      setTitle('');
      setDescription('');
      setLocation('');
      setCost('');
      setImage(null);
      setImagePreview(null);
      setTransportRating(5);
      setSafetyRating(5);
      setPopulationRating(5);
      setVegetationRating(5);

      // Перенаправляем на главную страницу через 1.5 секунды
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (error) {
      setError('Произошла ошибка при создании поста');
      console.error('Ошибка создания поста:', error);
    }
  };

  return (
    <div className="create-post-container">
      <div className="create-post-card">
        <h2 className="create-post-title">Создать новый пост о путешествии</h2>

        {/* Отображение ошибки */}
        {error && <div className="create-post-error">{error}</div>}

        {/* Отображение успешного сообщения */}
        {success && <div className="create-post-success">{success}</div>}

        <form onSubmit={handleSubmit} className="create-post-form">
          {/* Поле для названия поста */}
          <div className="form-field">
            <label htmlFor="title">Название поста *</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Например: Отдых в горах"
            />
          </div>

          {/* Поле для описания */}
          <div className="form-field">
            <label htmlFor="description">Описание *</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows="5"
              placeholder="Расскажите о вашем путешествии..."
            />
          </div>

          {/* Поле для местоположения */}
          <div className="form-field">
            <label htmlFor="location">Местоположение *</label>
            <input
              type="text"
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              placeholder="Город, страна"
            />
          </div>

          {/* Поле для стоимости */}
          <div className="form-field">
            <label htmlFor="cost">Стоимость путешествия (руб.)</label>
            <input
              type="number"
              id="cost"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              min="0"
              step="0.01"
              placeholder="0.00"
            />
          </div>

          {/* Поле для загрузки изображения */}
          <div className="form-field">
            <label htmlFor="image">Изображение</label>
            <input
              type="file"
              id="image"
              accept="image/*"
              onChange={handleImageChange}
            />
            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Превью" />
              </div>
            )}
          </div>

          {/* Секция оценок удобства */}
          <div className="ratings-section">
            <h3>Оценка удобства (от 1 до 10)</h3>
            
            {/* Оценка передвижения */}
            <div className="rating-field">
              <label htmlFor="transport">Передвижение: {transportRating}</label>
              <input
                type="range"
                id="transport"
                min="1"
                max="10"
                value={transportRating}
                onChange={(e) => setTransportRating(parseInt(e.target.value))}
              />
            </div>

            {/* Оценка безопасности */}
            <div className="rating-field">
              <label htmlFor="safety">Безопасность: {safetyRating}</label>
              <input
                type="range"
                id="safety"
                min="1"
                max="10"
                value={safetyRating}
                onChange={(e) => setSafetyRating(parseInt(e.target.value))}
              />
            </div>

            {/* Оценка населенности */}
            <div className="rating-field">
              <label htmlFor="population">Населенность: {populationRating}</label>
              <input
                type="range"
                id="population"
                min="1"
                max="10"
                value={populationRating}
                onChange={(e) => setPopulationRating(parseInt(e.target.value))}
              />
            </div>

            {/* Оценка растительности */}
            <div className="rating-field">
              <label htmlFor="vegetation">Растительность: {vegetationRating}</label>
              <input
                type="range"
                id="vegetation"
                min="1"
                max="10"
                value={vegetationRating}
                onChange={(e) => setVegetationRating(parseInt(e.target.value))}
              />
            </div>
          </div>

          {/* Кнопка отправки формы */}
          <button type="submit" className="submit-button">
            Создать пост
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;


