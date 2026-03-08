import { useState } from 'react';
import { notesAPI } from '../service/api';
import type { Note } from '../service/api';
import NoteItem from './NoteItem';

interface NoteListProps {
  notes: Note[];
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

function NoteList({ notes, loading, error, onRefresh }: NoteListProps) {
  const [actionError, setActionError] = useState<string | null>(null);

  const handleRefresh = () => {
    setActionError(null);
    onRefresh();
  };

  const handleDelete = async (id: number) => {
    setActionError(null);
    try {
      await notesAPI.delete(id);
      onRefresh();
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'Ошибка при удалении');
    }
  };

  const handleEdit = async (id: number, content: string) => {
    setActionError(null);
    try {
      await notesAPI.update(id, content);
      onRefresh();
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'Ошибка при сохранении');
    }
  };

  const displayError = actionError ?? error;

  return (
    <div className="list-notes">
      <button
        type="button"
        className="btn-refresh"
        onClick={handleRefresh}
        disabled={loading}
        title="Обновить"
      >
        ↻ Обновить
      </button>
      {loading && <p className="loading">Загрузка...</p>}
      {displayError && <p className="error">{displayError}</p>}
      {!loading && !displayError && (
        <div className="notes-cards">
          {notes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default NoteList;
