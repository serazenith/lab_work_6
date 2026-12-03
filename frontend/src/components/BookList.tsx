import type { Book } from "@/types/book";
import BookCard from "@/components/BookCard";

interface BookListProps {
  books: Book[];
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
  onSelectBook: (book: Book) => void;
}

export default function BookList({
  books,
  favoriteIds,
  onToggleFavorite,
  onSelectBook,
}: BookListProps) {
  if (books.length === 0) {
    return (
      <p className="empty-state">
        No books match your search. Try another title, author, or genre.
      </p>
    );
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          isFavorite={favoriteIds.includes(book.id)}
          onToggleFavorite={() => onToggleFavorite(book.id)}
          onShowDetails={() => onSelectBook(book)}
        />
      ))}
    </div>
  );
}
