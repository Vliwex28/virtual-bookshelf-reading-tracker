import { useNavigate, useParams } from "react-router-dom";
import { useBooksStore } from "../store/useBooksStore.js";
import { selectBookById } from "../store/booksSelectors.js";
import BookForm from "../components/BookForm.jsx";

export default function AddEditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const books = useBooksStore((s) => s.books);
  const addBook = useBooksStore((s) => s.addBook);
  const updateBook = useBooksStore((s) => s.updateBook);

  const existing = id ? selectBookById(books, id) : null;

  const handleSubmit = (data) => {
    if (existing) {
      updateBook(existing.id, data);
    } else {
      addBook(data);
    }
    navigate("/");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        {existing ? "Редагувати книгу" : "Додати книгу"}
      </h1>
      <BookForm initial={existing || {}} onSubmit={handleSubmit} />
    </div>
  );
}
