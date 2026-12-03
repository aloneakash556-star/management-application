# NoteSpace — React Notes Management Application

A responsive notes manager built with React + Vite. It supports creating, viewing, editing, deleting, searching, and pinning notes. Notes persist in the browser with `localStorage`.

## Features
- Create, edit, view and delete notes
- Search by note title or content
- Pin important notes
- Filter all notes and pinned notes
- Responsive layout for mobile and desktop
- Reusable React components and custom hooks
- React Router pages: Home and About
- Data persists after refreshing the browser using Local Storage
- Confirmation before deleting a note

## Tech stack
React, JavaScript, HTML, CSS, Vite, React Router, Lucide React icons, Browser Local Storage.

## Run locally
1. Install Node.js (LTS).
2. Extract this project and open the folder in VS Code.
3. Open the terminal in this folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (normally `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```

## GitHub submission
Create a new empty GitHub repository, then run these commands in this project folder:

```bash
git init
git add .
git commit -m "Build React notes management application"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own repository URL.

## LinkedIn submission
After pushing the repository, create a LinkedIn post. A suggested post is included in `LINKEDIN_POST.md`. Add your real GitHub repository URL before publishing, then copy the published LinkedIn post URL into the internship dashboard.

## Notes
- This project stores notes locally in the current browser. It does not use a cloud database or user accounts.
- The optional learning video is not required; the implementation is original.
