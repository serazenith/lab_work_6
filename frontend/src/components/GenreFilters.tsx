interface GenreFiltersProps {
  genres: string[];
  counts: Record<string, number>;
  activeGenre: string;
  onSelectGenre: (genre: string) => void;
}

export default function GenreFilters({
  genres,
  counts,
  activeGenre,
  onSelectGenre,
}: GenreFiltersProps) {
  const allGenres = ["All", ...genres];

  return (
    <div className="filters" role="group" aria-label="Filter books by genre">
      {allGenres.map((genre) => (
        <button
          key={genre}
          type="button"
          className={genre === activeGenre ? "filter filter--active" : "filter"}
          aria-pressed={genre === activeGenre}
          onClick={() => onSelectGenre(genre)}
        >
          {genre} ({counts[genre] ?? 0})
        </button>
      ))}
    </div>
  );
}
