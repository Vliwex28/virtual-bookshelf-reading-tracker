export default function Thumbnail({ src, alt }) {
  const fallback = "https://via.placeholder.com/80x120.png?text=No+Cover";

  return (
    <img
      src={src || fallback}
      alt={alt || "cover"}
      className="w-20 h-28 object-cover rounded border"
      onError={(e) => {
        e.target.src = fallback;
      }}
    />
  );
}
