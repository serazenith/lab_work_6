# Lesson 6 — React Components and Interactivity: Bookshelf

An interactive book catalog built with Next.js 16 (App Router), React 19 and TypeScript.
It is the customized version of the lesson's course catalog: the theme, data, interface,
palette and card styles are new, while the component architecture stays the same.

## Run

```bash
cd frontend
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Features

- Search by title **or author** (controlled input, case-insensitive).
- Genre filters with counts, e.g. `Fiction (3)`; the buttons are generated from the data.
- Reading list (favorites) with a live counter and a **Clear list** button.
- **Sort by** length, year or title.
- **Only my reading list** switch, combined with search and genre.
- Details panel with conditional rendering and a close button.
- Empty-state message when nothing matches.

## Structure

```
frontend/src/
  app/layout.tsx, page.tsx, globals.css
  components/SearchInput, GenreFilters, SortSelect, BookList, BookCard (+ .module.css),
             FavoritesCounter (+ .module.css)
  data/books.ts      — 10 typed books, genres calculated with new Set
  types/book.ts      — shared Book interface
```

`page.tsx` is the only Client Component (`"use client"`); it owns all state.
Explanations for the practice exercises are in [EXERCISES.md](EXERCISES.md).
