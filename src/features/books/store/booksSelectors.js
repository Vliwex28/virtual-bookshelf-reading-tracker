export const selectBookById = (books, id) =>
  books.find((b) => b.id === id) || null;
