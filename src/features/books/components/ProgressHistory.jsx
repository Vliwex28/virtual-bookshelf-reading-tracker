export default function ProgressHistory({ history }) {
  if (!history?.length) {
    return (
      <p className="text-sm text-gray-500 mt-2">Історія прогресу порожня.</p>
    );
  }

  return (
    <ul className="mt-2 space-y-1 text-sm">
      {history
        .slice()
        .reverse()
        .map((h, idx) => (
          <li key={idx} className="text-gray-700">
            {new Date(h.dateISO).toLocaleString()} — сторінка {h.page}
          </li>
        ))}
    </ul>
  );
}
