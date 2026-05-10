import { useBooksStore } from "../store/useBooksStore.js";

export default function BookCard({ book, onClick }) {
  const deleteBook = useBooksStore((s) => s.deleteBook);

  return (
    <div className="flex gap-3 justify-between items-start p-3 border rounded bg-white/10 hover:bg-white/20 transition cursor-pointer">
      {/* Картинка книги */}
      {book.coverUrl && (
        <img
          src={book.coverUrl}
          alt={book.title}
          className="w-16 h-24 object-cover rounded border border-white/20"
        />
      )}

      <div className="flex-1" onClick={onClick}>
        <h3 className="font-semibold text-teal-200">{book.title}</h3>

        {book.authors?.length > 0 && (
          <p className="text-sm text-white/70">{book.authors.join(", ")}</p>
        )}

        <p className="text-xs mt-1 text-teal-300">Статус: {book.status}</p>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          deleteBook(book.id);
        }}
        className="px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
      >
        Видалити
      </button>
    </div>
  );
}
