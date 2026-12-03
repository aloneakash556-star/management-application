import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, StickyNote, Sparkles, NotebookPen } from 'lucide-react'
import NoteCard from '../components/NoteCard'
import NoteModal from '../components/NoteModal'
import { useFilteredNotes } from '../hooks/useNotes'

export default function Home({ notesApi }) {
  const { notes, createNote, updateNote, deleteNote, togglePin } = notesApi
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const visibleNotes = useFilteredNotes(notes, search, filter)

  const save = (data) => {
    if (editing) updateNote(editing.id, data)
    else createNote(data)
    setModalOpen(false)
    setEditing(null)
  }
  const edit = (note) => { setEditing(note); setModalOpen(true) }
  const remove = (id) => {
    if (window.confirm('Delete this note? This action cannot be undone.')) deleteNote(id)
  }
  const openNew = () => { setEditing(null); setModalOpen(true) }

  return (
    <main className="main-content">
      <section className="welcome">
        <div>
          <span className="eyebrow"><Sparkles size={14} /> YOUR PERSONAL SPACE</span>
          <h1>Ideas worth <span>keeping.</span></h1>
          <p>A little space for all the things on your mind.</p>
        </div>
        <div className="welcome-art"><NotebookPen size={62} strokeWidth={1.25} /></div>
      </section>

      <section className="toolbar">
        <div className="search-box"><Search size={18} /><input aria-label="Search notes" placeholder="Search your notes..." value={search} onChange={e => setSearch(e.target.value)} />{search && <button onClick={() => setSearch('')}>Clear</button>}</div>
        <button className="button primary create-button" onClick={openNew}><Plus size={18} /> New note</button>
      </section>

      <section className="notes-heading">
        <div><h2>Your notes <span className="count">{notes.length}</span></h2><p>Everything you want to remember, in one place.</p></div>
        <div className="filters">
          <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All notes</button>
          <button className={filter === 'pinned' ? 'active' : ''} onClick={() => setFilter('pinned')}>Pinned</button>
        </div>
      </section>

      {visibleNotes.length ? (
        <section className="notes-grid" aria-label="Notes list">
          {visibleNotes.map(note => <NoteCard key={note.id} note={note} onEdit={edit} onDelete={remove} onPin={togglePin} />)}
        </section>
      ) : (
        <section className="empty-state">
          <div className="empty-icon"><StickyNote size={30} /></div>
          <h3>{search ? 'No matching notes' : filter === 'pinned' ? 'Nothing pinned yet' : 'Your page is waiting'}</h3>
          <p>{search ? 'Try another keyword or clear your search.' : 'Create your first note and keep your ideas close.'}</p>
          {!search && filter === 'all' && <button className="button primary" onClick={openNew}><Plus size={17} /> Create your first note</button>}
        </section>
      )}
      {modalOpen && <NoteModal note={editing} onClose={() => { setModalOpen(false); setEditing(null) }} onSave={save} />}
    </main>
  )
}
