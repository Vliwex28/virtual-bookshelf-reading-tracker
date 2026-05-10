export function filterBooks(books, { query, status, year }) {
  const q = query?.toLowerCase() || "";

  return books.filter((b) => {
    const matchesQuery =
      !q ||
      b.title.toLowerCase().includes(q) ||
      (b.authors || []).join(" ").toLowerCase().includes(q) ||
      (b.genres || []).join(" ").toLowerCase().includes(q);

    const matchesStatus =
      !status || status === "all" ? true : b.status === status;

    const matchesYear = !year ? true : String(b.year) === String(year);

    return matchesQuery && matchesStatus && matchesYear;
  });
}
