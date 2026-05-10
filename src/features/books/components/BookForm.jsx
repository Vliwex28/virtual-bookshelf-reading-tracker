import { useState } from "react";
import { validateBook } from "../utils/validateBook.js";

export default function BookForm({ initial = {}, onSubmit }) {
  const [title, setTitle] = useState(initial.title || "");
  const [authors, setAuthors] = useState(initial.authors?.join(", ") || "");
  const [coverUrl, setCoverUrl] = useState(initial.coverUrl || "");
  const [year, setYear] = useState(initial.year || "");
  const [genres, setGenres] = useState(initial.genres?.join(", ") || "");
  const [description, setDescription] = useState(initial.description || "");
  const [totalPages, setTotalPages] = useState(initial.totalPages || "");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      title,
      authors: authors
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean),
      coverUrl,
      year: year ? Number(year) : null,
      genres: genres
        .split(",")
        .map((g) => g.trim())
        .filter(Boolean),
      description,
      totalPages: totalPages ? Number(totalPages) : null,
    };

    const v = validateBook(data);
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }

    onSubmit(data);
  };

  return (
    <form className="space-y-4 max-w-lg" onSubmit={handleSubmit}>
      <div>
        <input
          className="border p-2 w-full rounded"
          placeholder="Назва книги *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && (
          <p className="text-xs text-red-600 mt-1">{errors.title}</p>
        )}
      </div>

      <input
        className="border p-2 w-full rounded"
        placeholder="Автори (через кому)"
        value={authors}
        onChange={(e) => setAuthors(e.target.value)}
      />

      <input
        className="border p-2 w-full rounded"
        placeholder="URL обкладинки"
        value={coverUrl}
        onChange={(e) => setCoverUrl(e.target.value)}
      />

      <input
        className="border p-2 w-full rounded"
        placeholder="Рік"
        type="number"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />

      <input
        className="border p-2 w-full rounded"
        placeholder="Жанри (через кому)"
        value={genres}
        onChange={(e) => setGenres(e.target.value)}
      />

      <textarea
        className="border p-2 w-full rounded"
        placeholder="Опис"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        className="border p-2 w-full rounded"
        placeholder="Кількість сторінок"
        type="number"
        value={totalPages}
        onChange={(e) => setTotalPages(e.target.value)}
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Зберегти
      </button>
    </form>
  );
}
