import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import LibraryView from "../features/books/pages/LibraryView.jsx";
import BookView from "../features/books/pages/BookView.jsx";
import AddEditBook from "../features/books/pages/AddEditBook.jsx";

import Notifications from "../components/Notifications";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <header className="border-b border-slate-800 px-4 py-3 flex justify-between items-center">
        <Link to="/" className="font-semibold text-lg">
          Book Tracker
        </Link>
        <nav className="flex gap-3 text-sm">
          <Link to="/" className="hover:text-emerald-300">
            Library
          </Link>
          <Link to="/add" className="hover:text-emerald-300">
            Add book
          </Link>
          <Link to="/settings" className="hover:text-emerald-300">
            Settings
          </Link>
        </nav>
      </header>

      <main className="p-4 max-w-5xl mx-auto">
        <Routes>
          <Route path="/" element={<LibraryView />} />
          <Route path="/book/:id" element={<BookView />} />
          <Route path="/add" element={<AddEditBook />} />
          <Route path="/edit/:id" element={<AddEditBook />} />
        </Routes>
      </main>
    </div>
  );
}
