import { Link } from 'react-router-dom'
import { ArrowLeft, Heart, LockKeyhole, Search, Smartphone } from 'lucide-react'

export default function About() {
  return <main className="main-content about-page">
    <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to notes</Link>
    <span className="eyebrow">ABOUT THIS PROJECT</span>
    <h1>Simple notes.<br /><span>Clear thinking.</span></h1>
    <p className="about-lead">NoteSpace is a lightweight notes manager designed to help you capture ideas, organise thoughts and find them whenever you need.</p>
    <div className="feature-list">
      <div><Search /><section><h3>Find it fast</h3><p>Search through note titles and content instantly.</p></section></div>
      <div><LockKeyhole /><section><h3>Saved on your device</h3><p>Your notes stay in this browser using Local Storage.</p></section></div>
      <div><Smartphone /><section><h3>Works on every screen</h3><p>A responsive layout for phones, tablets and desktops.</p></section></div>
      <div><Heart /><section><h3>Made to stay simple</h3><p>Create, edit, pin and delete notes without clutter.</p></section></div>
    </div>
  </main>
}
