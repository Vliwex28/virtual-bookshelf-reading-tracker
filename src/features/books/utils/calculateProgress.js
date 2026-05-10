export function calculateProgress(currentPage, totalPages) {
  if (!totalPages || totalPages <= 0) return 0;
  return Math.min(100, Math.round((currentPage / totalPages) * 100));
}
