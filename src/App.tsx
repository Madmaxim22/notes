import { useState, useEffect, useCallback } from 'react';
import './App.css';
import NoteForm from './component/NoteForm';
import NoteList from './component/NoteList';
import { notesAPI } from './service/api';
import type { Note } from './service/api';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await notesAPI.getAll();
      setNotes(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка загрузки');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  return (
    <div className="container-notes">
      <NoteForm onAdded={loadNotes} />
      <NoteList
        notes={notes}
        loading={loading}
        error={error}
        onRefresh={loadNotes}
      />
    </div>
  );
}

export default App;
