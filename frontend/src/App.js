import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NoteList from './components/NoteList';
import NoteForm from './components/NoteForm';
import NoteDetail from './components/NoteDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <h1>Мои Заметки</h1>
        <Routes>
          <Route path="/" element={<NoteList />} />
          <Route path="/new" element={<NoteForm />} />
          <Route path="/note/:id" element={<NoteDetail />} />
          <Route path="/edit/:id" element={<NoteForm />} />
        </Routes>
      </div>
    </Router>
  );
}
export default App;