interface SearchInputProps {
  value: string;
  onChange: (newValue: string) => void;
}

export default function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="search">
      <label htmlFor="book-search" className="search__label">
        Search by title or author
      </label>
      <input
        id="book-search"
        type="search"
        className="search__input"
        placeholder="For example, Orwell"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
