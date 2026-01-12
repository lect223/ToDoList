import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

const API_URL = 'http://127.0.0.1:8000/api/notes/';

function NoteDetail() {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNote();
  }, [id]);

  const fetchNote = async () => {
    try {
      const response = await axios.get(`${API_URL}${id}/`);
      setNote(response.data);
    } catch (error) {
      console.error('Ошибка загрузки:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Загрузка...</div>;
  if (!note) return <div>Заметка не найдена</div>;

  return (
    <div>
      <h2>{note.title}</h2>
      <div style={{marginBottom: '20px'}}>
        <p><strong>Статус:</strong> {note.completed ? '✅ Выполнено' : '⏳ В работе'}</p>
        <p><strong>Создано:</strong> {new Date(note.created_at).toLocaleString()}</p>
      </div>
      
      <div style={{
        background: '#f5f5f5',
        padding: '15px',
        borderRadius: '5px',
        marginBottom: '20px'
      }}>
        <h3>Описание:</h3>
        <p>{note.content || 'Нет описания'}</p>
      </div>
      
      <div>
        <Link to={`/edit/${note.id}`} style={{marginRight: '10px'}}>
          <button>✏️ Редактировать</button>
        </Link>
        <Link to="/">
          <button>← Назад к списку</button>
        </Link>
      </div>
    </div>
  );
}

export default NoteDetail;  // ВАЖНО: export default