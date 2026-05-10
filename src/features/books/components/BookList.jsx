import BookCard from "./BookCard.jsx";

export default function BookList({ books, onSelect }) {
  if (!books.length) {
    return <p className="mt-4 text-sm text-gray-500">Немає книг.</p>;
  }

  return (
    <div className="mt-4 space-y-3">
      {books.map((b) => (
        <BookCard key={b.id} book={b} onClick={() => onSelect(b)} />
      ))}
    </div>
  );
}
