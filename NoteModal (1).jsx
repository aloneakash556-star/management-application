import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const colors = ['violet', 'blue', 'green', 'peach']

export default function NoteModal({ note, onClose, onSave }) {
  const [title, setTitle] = useState(note?.title || '')
  const [content, setContent] = useState(note?.content || '')
  const [color, setColor] = useState(note?.color || 'violet')

  useEffect(() => {
    const handleKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const submit = (event) => {
    event.preventDefault()
    if (!title.trim()) return
    onSave({ title, content, color })
  }

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit}>
        <div className="modal-heading">
          <div>
            <span className="eyebrow">{note ? 'UPDATE YOUR THOUGHTS' : 'CAPTURE AN IDEA'}</span>
            <h2>{note ? 'Edit note' : 'Create a note'}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X /></button>
        </div>
        <label htmlFor="note-title">Title</label>
        <input id="note-title" autoFocus maxLength={80} placeholder="Give your note a title..." value={title} onChange={e => setTitle(e.target.value)} required />
        <label htmlFor="note-content">Your note</label>
        <textarea id="note-content" rows="7" placeholder="Write down your thoughts..." value={content} onChange={e => setContent(e.target.value)} />
        <label>Choose a colour</label>
        <div className="color-options">
          {colors.map(item => <button key={item} type="button" aria-label={`${item} note colour`} className={`color-dot ${item} ${color === item ? 'selected' : ''}`} onClick={() => setColor(item)} />)}
        </div>
        <div className="modal-actions">
          <button type="button" className="button secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="button primary">{note ? 'Save changes' : 'Save note'}</button>
        </div>
      </form>
    </div>
  )
}
