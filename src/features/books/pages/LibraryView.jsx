import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooksStore } from "../store/useBooksStore.js";
import { filterBooks } from "../utils/filterBooks.js";
import SearchBar from "../../../components/SearchBar.jsx";
import Filters from "../../../components/Filters.jsx";
import BookList from "../components/BookList.jsx";

export default function LibraryView() {
  const navigate = useNavigate();
  const books = useBooksStore((s) => s.books);

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [year, setYear] = useState("");

  const filtered = filterBooks(books, { query, status, year });

  const total = books.length;
  const want = books.filter((b) => b.status === "want").length;
  const reading = books.filter((b) => b.status === "reading").length;
  const read = books.filter((b) => b.status === "read").length;

  return (
    <div className="space-y-8 relative overflow-hidden">
      <div className="text-center space-y-2 animate-fadeIn">
        <h1 className="text-3xl font-bold text-teal-200 drop-shadow-md"></h1>
        <p className="text-white/70 text-sm">
          Твоя особиста колекція прочитаних, бажаних і улюблених книг
        </p>
      </div>
      <div className="flex justify-center gap-3 mt-4">
        <button
          onClick={() => navigate("/add")}
          className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg shadow-md transition"
        >
          Додати книгу
        </button>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="px-4 py-2 bg-white/10 hover:bg-white/20 text-teal-300 rounded-lg border border-white/20 transition"
        >
          🔍 Пошук
        </button>

        <button
          onClick={() => useBooksStore.getState().clear()}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-md transition"
        >
          🗑 Очистити
        </button>
      </div>

      <div className="absolute top-0 bottom-0 w-64 opacity-50 pointer-events-none select-none z-[999]">
        <img
          src="/images/decor-left.png"
          alt="book decor"
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="h-[2px] w-full bg-teal-300/40 rounded-full"></div>

      <div className="grid grid-cols-4 gap-3 text-center text-white/80 text-sm">
        <div className="bg-white/10 p-3 rounded-xl border border-white/10">
          <p className="text-teal-300 font-semibold">{total}</p>
          <p>Усього</p>
        </div>

        <div className="bg-white/10 p-3 rounded-xl border border-white/10">
          <p className="text-teal-300 font-semibold">{want}</p>
          <p>Хочу</p>
        </div>

        <div className="bg-white/10 p-3 rounded-xl border border-white/10">
          <p className="text-teal-300 font-semibold">{reading}</p>
          <p>Читаю</p>
        </div>

        <div className="bg-white/10 p-3 rounded-xl border border-white/10">
          <p className="text-teal-300 font-semibold">{read}</p>
          <p>Прочитано</p>
        </div>
      </div>

      <div className="bg-white/10 p-4 rounded-xl border border-white/10 shadow-sm animate-fadeIn">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Пошук по назві, автору, тегах"
        />
      </div>

      <div className="bg-white/10 p-4 rounded-xl border border-white/10 shadow-sm animate-fadeIn">
        <Filters
          status={status}
          onStatusChange={setStatus}
          year={year}
          onYearChange={setYear}
        />
      </div>
      <div className="h-[1px] w-full bg-white/10 my-4"></div>

      <h2 className="text-lg font-semibold text-teal-200 mb-2">Усі книги</h2>

      {filtered.length === 0 && (
        <div className="text-center py-10 space-y-3 animate-fadeIn">
          <p className="text-white/70">Тут поки порожньо…</p>
          <p className="text-teal-300 font-semibold">Додай свою першу книгу!</p>
        </div>
      )}

      <BookList books={filtered} onSelect={(b) => navigate(`/books/${b.id}`)} />
    </div>
  );
}
