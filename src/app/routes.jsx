import { Routes, Route } from "react-router-dom";
import LibraryView from "../features/books/pages/LibraryView.jsx";
import BookView from "../features/books/pages/BookView.jsx";
import AddEditBook from "../features/books/pages/AddEditBook.jsx";

export default function RoutesRoot() {
  return (
    <Routes>
      <Route path="/" element={<LibraryView />} />
      <Route path="/books/new" element={<AddEditBook />} />
      <Route path="/books/:id" element={<BookView />} />
    </Routes>
  );
}
