# Practice exercises — explanations

All shared state lives in `HomePage` (`src/app/page.tsx`). It is the closest common
parent of every component that reads or changes the data, so each value has exactly
one owner and no component keeps a duplicate copy.

## 15. Ninth item in an existing genre
Added more books to `data/books.ts` (10 in total). No component code changed:
`BookList` maps over whatever array it receives.

## 16. New category appears automatically
`genres` is calculated with `Array.from(new Set(books.map(...)))`. The *Self-Growth*
genre was added only as data, and its filter button appeared on its own.

## 17. Count in every filter label
- State: none — counts are derived from `books` in `HomePage` on every render.
- New prop: `counts: Record<string, number>` on `GenreFilters`.
- Why here: `HomePage` already imports the data; calculating counts in the parent keeps
  `GenreFilters` a simple presentational component.

## 18. Clear Favorites button
- State owner: `HomePage` (`favoriteIds`), the button calls `setFavoriteIds([])`.
- No new props: the button sits in the header next to `FavoritesCounter`.
- Why here: the same array feeds the counter and the cards, so clearing it in one place
  updates both.

## 19. FavoritesCounter.module.css
The counter's styles moved out of `globals.css` into `FavoritesCounter.module.css`,
used as `styles.counter` and `styles.count`.

## 20. Sort by duration (length)
- New state: `sortBy` (`"default" | "pages" | "year" | "title"`) in `HomePage`.
- New component `SortSelect` with props `value` and `onChange`.
- Why here: sorting is applied to the filtered list, which is calculated in `HomePage`.

## 21. Only Favorites toggle
- New state: `onlyFavorites: boolean` in `HomePage`.
- Combined in the same `filter` call with the genre and search conditions.
- Why here: the condition needs `favoriteIds`, which already lives in `HomePage`;
  storing the switch anywhere else would require copying that array.
