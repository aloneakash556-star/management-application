import { CalendarDays, Pin, PinOff, Pencil, Trash2 } from 'lucide-react'

export default function NoteCard({ note, onEdit, onDelete, onPin }) {
  const date = new Date(note.updatedAt).toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric'
  })

  return (
    <article className={`note-card ${note.color}`}>
      <div className="note-card-top">
        <span className="note-label">{note.pinned ? 'PINNED NOTE' : 'MY NOTE'}</span>
        <button className="icon-button" title={note.pinned ? 'Unpin note' : 'Pin note'} onClick={() => onPin(note.id)}>
          {note.pinned ? <Pin size={17} /> : <PinOff size={17} />}
        </button>
      </div>
      <button className="note-open" onClick={() => onEdit(note)} aria-label={`Edit ${note.title}`}>
        <h3>{note.title}</h3>
        <p>{note.content || 'No additional details.'}</p>
      </button>
      <div className="note-card-footer">
        <span><CalendarDays size={14} /> {date}</span>
        <div className="note-actions">
          <button className="icon-button" title="Edit note" onClick={() => onEdit(note)}><Pencil size={16} /></button>
          <button className="icon-button danger" title="Delete note" onClick={() => onDelete(note.id)}><Trash2 size={16} /></button>
        </div>
      </div>
    </article>
  )
}
