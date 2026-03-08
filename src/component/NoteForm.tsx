import { useState } from 'react';
import { notesAPI } from '../service/api';

interface NoteFormProps {
  onAdded: () => void;
}

function NoteForm({ onAdded }: NoteFormProps) {
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) return;
    setError(null);
    setIsLoading(true);
    try {
      await notesAPI.create(trimmed);
      setContent('');
      onAdded();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка при добавлении');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <textarea
        className="note-content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Текст заметки"
        aria-label="Текст заметки"
      />
      {error && <p className="note-form-error">{error}</p>}
      <button className="btn-form" type="submit" disabled={isLoading}>
        Добавить
      </button>
    </form>
  );
}

export default NoteForm;
