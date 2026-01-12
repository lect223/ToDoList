import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_URL = 'http://127.0.0.1:8000/api/notes/';

function NoteList() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await axios.get(API_URL);
      setNotes(response.data);
    } catch (error) {
      console.error('Ошибка загрузки:', error);
    }
  };

  const deleteNote = async (id) => {
    if (window.confirm('Удалить заметку?')) {
      try {
        await axios.delete(`${API_URL}${id}/`);
        fetchNotes();
      } catch (error) {
        console.error('Ошибка удаления:', error);
      }
    }
  };

  return (
    <div>
      <h2>Список заметок</h2>
      <Link to="/new">
        <button style={{padding: '10px', margin: '10px 0'}}>
          + Создать новую заметку
        </button>
      </Link>
      
      <ul style={{listStyle: 'none', padding: 0}}>
        {notes.length === 0 ? (
          <li>Нет заметок. Создайте первую!</li>
        ) : (
          notes.map(note => (
            <li key={note.id} style={{
              border: '1px solid #ddd',
              margin: '10px 0',
              padding: '10px',
              borderRadius: '5px'
            }}>
              <h3>{note.title}</h3>
              <p>{note.content || 'Нет описания'}</p>
              <p>Статус: {note.completed ? '✅ Выполнено' : '⏳ В работе'}</p>
              <div>
                <Link to={`/note/${note.id}`} style={{marginRight: '10px'}}>
                  📄 Просмотр
                </Link>
                <Link to={`/edit/${note.id}`} style={{marginRight: '10px'}}>
                  ✏️ Редактировать
                </Link>
                <button 
                  onClick={() => deleteNote(note.id)}
                  style={{color: 'red', border: 'none', background: 'none', cursor: 'pointer'}}
                >
                  🗑️ Удалить
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default NoteList;  // ВАЖНО: export default