import { NavLink, Route, Routes, Link } from 'react-router-dom'
import { BookOpen, Github, House, Info } from 'lucide-react'
import { useNotes } from './hooks/useNotes'
import Home from './pages/Home'
import About from './pages/About'

export default function App() {
  const notesApi = useNotes()
  return <div className="app-shell">
    <header className="site-header">
      <Link to="/" className="brand"><span className="brand-mark"><BookOpen size={20} /></span><span>note<span className="brand-accent">space</span></span></Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end><House size={16} /> Notes</NavLink>
        <NavLink to="/about"><Info size={16} /> About</NavLink>
      </nav>
      <a className="github-link" href="https://github.com/" target="_blank" rel="noreferrer"><Github size={17} /> <span>GitHub</span></a>
    </header>
    <Routes>
      <Route path="/" element={<Home notesApi={notesApi} />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<main className="main-content"><h1>Page not found</h1><Link to="/">Return to notes</Link></main>} />
    </Routes>
    <footer className="site-footer"><span>© {new Date().getFullYear()} NoteSpace</span><span>Made for your next big idea.</span></footer>
  </div>
}
