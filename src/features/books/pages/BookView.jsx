import { useParams, useNavigate } from "react-router-dom";
import { useBooksStore } from "../store/useBooksStore.js";
import { selectBookById } from "../store/booksSelectors.js";
import ProgressTracker from "../components/ProgressTracker.jsx";
import ProgressHistory from "../components/ProgressHistory.jsx";
import NotesAndQuotes from "../components/NotesAndQuotes.jsx";
import RecommendationEngine from "../components/RecommendationEngine.jsx";

export default function BookView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const books = useBooksStore((s) => s.books);
  const updateStatus = useBooksStore((s) => s.updateStatus);
  const updateProgress = useBooksStore((s) => s.updateProgress);
  const addNote = useBooksStore((s) => s.addNote);
  const addQuote = useBooksStore((s) => s.addQuote);
  const deleteBook = useBooksStore((s) => s.deleteBook);

  const book = selectBookById(books, id);

  if (!book) {
    return <p>Книга не знайдена.</p>;
  }

  const handleDelete = () => {
    if (window.confirm("Видалити книгу?")) {
      deleteBook(book.id);
      navigate("/");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h1 className="text-2xl font-bold">{book.title}</h1>
          {book.authors?.length > 0 && (
            <p className="text-sm text-gray-600">{book.authors.join(", ")}</p>
          )}
          {book.year && (
            <p className="text-sm text-gray-500 mt-1">Рік: {book.year}</p>
          )}
          {book.genres?.length > 0 && (
            <p className="text-sm text-gray-500 mt-1">
              Жанри: {book.genres.join(", ")}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <select
            className="border p-2 rounded text-sm"
            value={book.status}
            onChange={(e) => updateStatus(book.id, e.target.value)}
          >
            <option value="want">Хочу прочитати</option>
            <option value="reading">Читаю</option>
            <option value="read">Прочитано</option>
          </select>
          <button
            className="border border-red-500 text-red-500 px-3 py-1 rounded text-sm"
            onClick={handleDelete}
          >
            Видалити
          </button>
        </div>
      </div>

      {book.description && (
        <p className="text-sm text-gray-700">{book.description}</p>
      )}

      {book.status === "reading" && (
        <div>
          <h2 className="font-semibold mb-2">Прогрес читання</h2>
          <ProgressTracker
            book={book}
            onUpdate={(p) => updateProgress(book.id, p)}
          />
          <ProgressHistory history={book.progressHistory} />
        </div>
      )}

      <NotesAndQuotes
        book={book}
        onAddNote={(text) => addNote(book.id, text)}
        onAddQuote={(text, page) => addQuote(book.id, text, page)}
      />

      <div>
        <h2 className="font-semibold mt-4 mb-2">Рекомендації</h2>
        <RecommendationEngine
          allBooks={books}
          currentBook={book}
          onSelect={(b) => navigate(`/books/${b.id}`)}
        />
      </div>
    </div>
  );
}
