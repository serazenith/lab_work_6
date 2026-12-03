"use client";

import { useState } from "react";
import SearchInput from "@/components/SearchInput";
import GenreFilters from "@/components/GenreFilters";
import SortSelect, { type SortOption } from "@/components/SortSelect";
import BookList from "@/components/BookList";
import FavoritesCounter from "@/components/FavoritesCounter";
import { books, genres } from "@/data/books";
import type { Book } from "@/types/book";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  function handleToggleFavorite(id: number) {
    setFavoriteIds((previousIds) =>
      previousIds.includes(id)
        ? previousIds.filter((favoriteId) => favoriteId !== id)
        : [...previousIds, id]
    );
  }

  function handleClearFavorites() {
    setFavoriteIds([]);
    setOnlyFavorites(false);
  }

  const query = searchQuery.trim().toLowerCase();

  const filteredBooks = books.filter((book) => {
    const matchesGenre = selectedGenre === "All" || book.genre === selectedGenre;
    const matchesSearch =
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query);
    const matchesFavorites = !onlyFavorites || favoriteIds.includes(book.id);
    return matchesGenre && matchesSearch && matchesFavorites;
  });

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sortBy === "pages") return a.pages - b.pages;
    if (sortBy === "year") return b.year - a.year;
    if (sortBy === "title") return a.title.localeCompare(b.title);
    return a.id - b.id;
  });

  const genreCounts: Record<string, number> = { All: books.length };
  for (const book of books) {
    genreCounts[book.genre] = (genreCounts[book.genre] ?? 0) + 1;
  }

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <div>
            <h1 className="site-title">Bookshelf</h1>
            <p className="site-subtitle">Find your next book and build a reading list</p>
          </div>
          <div className="header-actions">
            <FavoritesCounter count={favoriteIds.length} />
            <button
              type="button"
              className="clear-button"
              onClick={handleClearFavorites}
              disabled={favoriteIds.length === 0}
            >
              Clear list
            </button>
          </div>
        </div>
      </header>

      <main className="main">
        <section aria-label="Search and filters">
          <div className="controls">
            <SearchInput value={searchQuery} onChange={setSearchQuery} />
            <SortSelect value={sortBy} onChange={setSortBy} />
            <label className="only-favorites">
              <input
                type="checkbox"
                checked={onlyFavorites}
                onChange={(event) => setOnlyFavorites(event.target.checked)}
              />
              Only my reading list
            </label>
          </div>
          <GenreFilters
            genres={genres}
            counts={genreCounts}
            activeGenre={selectedGenre}
            onSelectGenre={setSelectedGenre}
          />
        </section>

        {selectedBook && (
          <section className="details" aria-label="Book details">
            <button
              type="button"
              className="details__close"
              aria-label="Close book details"
              onClick={() => setSelectedBook(null)}
            >
              ✕
            </button>
            <h2>{selectedBook.title}</h2>
            <p className="details__author">{selectedBook.author}</p>
            <p>{selectedBook.description}</p>
            <dl className="details__facts">
              <div>
                <dt>Genre</dt>
                <dd>{selectedBook.genre}</dd>
              </div>
              <div>
                <dt>Published</dt>
                <dd>{selectedBook.year}</dd>
              </div>
              <div>
                <dt>Length</dt>
                <dd>about {selectedBook.pages} pages</dd>
              </div>
              <div>
                <dt>Reading difficulty</dt>
                <dd>{selectedBook.difficulty}</dd>
              </div>
            </dl>
          </section>
        )}

        <p className="result-count">
          Showing {sortedBooks.length} of {books.length} books
        </p>

        <BookList
          books={sortedBooks}
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onSelectBook={setSelectedBook}
        />
      </main>

      <footer className="site-footer">
        <p>&copy; 2026 Bookshelf. Lesson 6 learning project.</p>
      </footer>
    </>
  );
}
