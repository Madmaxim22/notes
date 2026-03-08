import { useState, useEffect } from 'react';
import type { Note } from '../service/api';

interface NoteItemProps {
  note: Note;
  onDelete: (id: number) => void;
  onEdit: (id: number, content: string) => void;
}

function NoteItem({ note, onDelete, onEdit }: NoteItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(note.content);

  useEffect(() => {
    if (!isEditing) setEditContent(note.content);
  }, [note.id, note.content, isEditing]);

  const handleSave = () => {
    const trimmed = editContent.trim();
    if (trimmed && trimmed !== note.content) {
      onEdit(note.id, trimmed);
    }
    setIsEditing(false);
    setEditContent(note.content);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditContent(note.content);
  };

  if (isEditing) {
    return (
      <div className="note-card note-card--editing">
        <textarea
          className="note-content note-content--inline"
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
          autoFocus
          aria-label="Редактировать заметку"
        />
        <div className="note-card-actions">
          <button
            type="button"
            className="btn-save"
            onClick={handleSave}
            title="Сохранить"
          >
            Сохранить
          </button>
          <button
            type="button"
            className="btn-cancel"
            onClick={handleCancel}
            title="Отмена"
          >
            Отмена
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="note-card">
      <p className="note-card-content">{note.content}</p>
      <div className="note-card-actions">
        <button
          type="button"
          className="btn-edit"
          onClick={() => {
            setEditContent(note.content);
            setIsEditing(true);
          }}
          title="Редактировать"
          aria-label="Редактировать"
        >
          ✎
        </button>
        <button
          type="button"
          className="btn-delete"
          onClick={() => onDelete(note.id)}
          title="Удалить"
          aria-label="Удалить"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default NoteItem;
