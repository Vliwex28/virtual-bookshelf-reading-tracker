import { useState } from "react";

export default function NotesAndQuotes({ book, onAddNote, onAddQuote }) {
  const [note, setNote] = useState("");
  const [quote, setQuote] = useState("");
  const [quotePage, setQuotePage] = useState("");

  const handleNote = (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    onAddNote(note.trim());
    setNote("");
  };

  const handleQuote = (e) => {
    e.preventDefault();
    if (!quote.trim()) return;
    onAddQuote(quote.trim(), quotePage ? Number(quotePage) : null);
    setQuote("");
    setQuotePage("");
  };

  return (
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      <div>
        <h3 className="font-semibold mb-2">Нотатки</h3>
        <form className="space-y-2" onSubmit={handleNote}>
          <textarea
            className="border p-2 w-full rounded"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Нова нотатка..."
          />
          <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
            Додати нотатку
          </button>
        </form>
        <ul className="mt-2 space-y-1 text-sm">
          {book.notes?.map((n) => (
            <li key={n.id} className="border-b pb-1">
              <div>{n.text}</div>
              <div className="text-xs text-gray-500">
                {new Date(n.dateISO).toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Цитати</h3>
        <form className="space-y-2" onSubmit={handleQuote}>
          <textarea
            className="border p-2 w-full rounded"
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            placeholder="Нова цитата..."
          />
          <input
            className="border p-2 w-full rounded"
            type="number"
            placeholder="Сторінка"
            value={quotePage}
            onChange={(e) => setQuotePage(e.target.value)}
          />
          <button className="bg-purple-600 text-white px-3 py-1 rounded text-sm">
            Додати цитату
          </button>
        </form>
        <ul className="mt-2 space-y-1 text-sm">
          {book.quotes?.map((q) => (
            <li key={q.id} className="border-b pb-1">
              <div>"{q.text}"</div>
              <div className="text-xs text-gray-500">
                {q.page && <>Сторінка {q.page} · </>}
                {new Date(q.dateISO).toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
