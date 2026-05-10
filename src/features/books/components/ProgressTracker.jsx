import { useState } from "react";
import { calculateProgress } from "../utils/calculateProgress.js";

export default function ProgressTracker({ book, onUpdate }) {
  const [page, setPage] = useState(book.currentPage || 0);
  const progress = calculateProgress(page, book.totalPages);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(Number(page));
  };

  if (!book.totalPages) {
    return (
      <p className="text-sm text-gray-500">
        Вкажіть кількість сторінок, щоб відстежувати прогрес.
      </p>
    );
  }

  return (
    <form className="space-y-2" onSubmit={handleSubmit}>
      <div className="flex items-center gap-2">
        <input
          className="border p-2 rounded w-24"
          type="number"
          value={page}
          onChange={(e) => setPage(e.target.value)}
        />
        <span className="text-sm text-gray-600">{progress}%</span>
      </div>
      <button className="bg-green-600 text-white px-3 py-1 rounded text-sm">
        Оновити прогрес
      </button>
    </form>
  );
}
