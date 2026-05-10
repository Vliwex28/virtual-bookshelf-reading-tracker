export default function Filters({
  status,
  onStatusChange,
  year,
  onYearChange,
}) {
  return (
    <div className="flex flex-wrap gap-2 mt-2">
      <select
        className="border p-2 rounded"
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        <option value="all">Усі</option>
        <option value="want">Хочу прочитати</option>
        <option value="reading">Читаю</option>
        <option value="read">Прочитано</option>
      </select>

      <input
        className="border p-2 rounded"
        type="number"
        placeholder="Рік"
        value={year}
        onChange={(e) => onYearChange(e.target.value)}
      />
    </div>
  );
}
