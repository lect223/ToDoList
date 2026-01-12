import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const API_URL = 'http://127.0.0.1:8000/api/notes/';

function NoteForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = id !== undefined;
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    completed: false
  });

  useEffect(() => {
    if (isEdit) {
      fetchNote();
    }
  }, [id]);

  const fetchNote = async () => {
    try {
      const response = await axios.get(`${API_URL}${id}/`);
      setFormData(response.data);
    } catch (error) {
      console.error('Ошибка загрузки:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(`${API_URL}${id}/`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      navigate('/');
    } catch (error) {
      console.error('Ошибка сохранения:', error);
      alert('Ошибка сохранения. Проверьте данные.');
    }
  };

  return (
    <div>
      <h2>{isEdit ? 'Редактирование заметки' : 'Новая заметка'}</h2>
      <form onSubmit={handleSubmit}>
        <div style={{marginBottom: '15px'}}>
          <label>Заголовок:</label>
          <input 
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            style={{width: '100%', padding: '8px', boxSizing: 'border-box'}}
          />
        </div>
        
        <div style={{marginBottom: '15px'}}>
          <label>Описание:</label>
          <textarea 
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows="4"
            style={{width: '100%', padding: '8px', boxSizing: 'border-box'}}
          />
        </div>
        
        <div style={{marginBottom: '15px'}}>
          <label>
            <input 
              type="checkbox"
              name="completed"
              checked={formData.completed}
              onChange={handleChange}
            />
            Выполнено
          </label>
        </div>
        
        <button type="submit" style={{padding: '10px 20px', marginRight: '10px'}}>
          {isEdit ? 'Обновить' : 'Создать'}
        </button>
        <button 
          type="button" 
          onClick={() => navigate('/')}
          style={{padding: '10px 20px'}}
        >
          Отмена
        </button>
      </form>
    </div>
  );
}

export default NoteForm;  // ВАЖНО: export default