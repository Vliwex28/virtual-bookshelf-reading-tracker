export function getRecommendations(allBooks, currentBook, limit = 5) {
  if (!currentBook) return [];

  const currentGenres = new Set(currentBook.genres || []);
  const currentAuthors = new Set(currentBook.authors || []);

  const scored = allBooks
    .filter((b) => b.id !== currentBook.id)
    .map((b) => {
      let score = 0;

      (b.genres || []).forEach((g) => {
        if (currentGenres.has(g)) score += 2;
      });

      (b.authors || []).forEach((a) => {
        if (currentAuthors.has(a)) score += 3;
      });

      return { book: b, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((x) => x.book);
}
