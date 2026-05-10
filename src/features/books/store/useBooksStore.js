import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuid } from "uuid";

export const useBooksStore = create(
  persist(
    (set, get) => ({
      books: [],

      addBook: (data) => {
        const newBook = {
          id: uuid(),
          title: data.title,
          authors: data.authors || [],
          coverUrl: data.coverUrl || "",
          year: data.year || null,
          genres: data.genres || [],
          description: data.description || "",
          totalPages: data.totalPages || null,
          status: "want",
          currentPage: 0,
          progressHistory: [],
          notes: [],
          quotes: [],
          createdAtISO: new Date().toISOString(),
        };

        set({ books: [...get().books, newBook] });
      },

      updateBook: (id, updates) => {
        set({
          books: get().books.map((b) =>
            b.id === id ? { ...b, ...updates } : b,
          ),
        });
      },

      deleteBook: (id) => {
        set({ books: get().books.filter((b) => b.id !== id) });
      },

      updateProgress: (id, page) => {
        const book = get().books.find((b) => b.id === id);
        if (!book) return;

        const entry = {
          dateISO: new Date().toISOString(),
          page,
        };

        set({
          books: get().books.map((b) =>
            b.id === id
              ? {
                  ...b,
                  currentPage: page,
                  progressHistory: [...b.progressHistory, entry],
                }
              : b,
          ),
        });
      },

      addNote: (id, text) => {
        const note = {
          id: uuid(),
          text,
          dateISO: new Date().toISOString(),
        };

        set({
          books: get().books.map((b) =>
            b.id === id ? { ...b, notes: [...b.notes, note] } : b,
          ),
        });
      },

      addQuote: (id, text, page) => {
        const quote = {
          id: uuid(),
          text,
          page,
          dateISO: new Date().toISOString(),
        };

        set({
          books: get().books.map((b) =>
            b.id === id ? { ...b, quotes: [...b.quotes, quote] } : b,
          ),
        });
      },
    }),
    {
      name: "books-storage",
    },
  ),
);
