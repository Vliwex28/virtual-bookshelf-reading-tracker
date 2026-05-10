import { getRecommendations } from "../utils/recommendationLogic.js";
import BookCard from "./BookCard.jsx";

export default function RecommendationEngine({
  allBooks,
  currentBook,
  onSelect,
}) {
  const recs = getRecommendations(allBooks, currentBook);

  if (!recs.length) {
    return (
      <p className="text-sm text-gray-500 mt-2">Поки що немає рекомендацій.</p>
    );
  }

  return (
    <div className="mt-3 space-y-2">
      {recs.map((b) => (
        <BookCard key={b.id} book={b} onClick={() => onSelect(b)} />
      ))}
    </div>
  );
}
