export type SortOption = "default" | "pages" | "year" | "title";

interface SortSelectProps {
  value: SortOption;
  onChange: (newValue: SortOption) => void;
}

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="sort">
      <label htmlFor="book-sort" className="sort__label">
        Sort by
      </label>
      <select
        id="book-sort"
        className="sort__select"
        value={value}
        onChange={(event) => onChange(event.target.value as SortOption)}
      >
        <option value="default">Catalog order</option>
        <option value="pages">Length (shortest first)</option>
        <option value="year">Year (newest first)</option>
        <option value="title">Title (A–Z)</option>
      </select>
    </div>
  );
}
