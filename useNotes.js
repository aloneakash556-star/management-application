import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'notespace-notes-v1'

function readNotes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function useNotes() {
  const [notes, setNotes] = useState(readNotes)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  const createNote = (note) => {
    const newNote = {
      id: crypto.randomUUID(),
      title: note.title.trim(),
      content: note.content.trim(),
      color: note.color || 'violet',
      pinned: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    setNotes(current => [newNote, ...current])
  }

  const updateNote = (id, updates) => {
    setNotes(current => current.map(note =>
      note.id === id
        ? { ...note, ...updates, title: updates.title.trim(), content: updates.content.trim(), updatedAt: new Date().toISOString() }
        : note
    ))
  }

  const deleteNote = (id) => setNotes(current => current.filter(note => note.id !== id))
  const togglePin = (id) => setNotes(current => current.map(note => note.id === id ? { ...note, pinned: !note.pinned } : note))

  return { notes, createNote, updateNote, deleteNote, togglePin }
}

export function useFilteredNotes(notes, search, filter) {
  return useMemo(() => {
    const query = search.trim().toLowerCase()
    return notes
      .filter(note => filter === 'pinned' ? note.pinned : true)
      .filter(note => !query || `${note.title} ${note.content}`.toLowerCase().includes(query))
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || new Date(b.updatedAt) - new Date(a.updatedAt))
  }, [notes, search, filter])
}
