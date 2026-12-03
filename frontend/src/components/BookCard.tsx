import type { Book } from "@/types/book";
import styles from "./BookCard.module.css";

interface BookCardProps {
  book: Book;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onShowDetails: () => void;
}

export default function BookCard({
  book,
  isFavorite,
  onToggleFavorite,
  onShowDetails,
}: BookCardProps) {
  const favoriteClass = isFavorite
    ? `${styles.favoriteButton} ${styles.favoriteButtonActive}`
    : styles.favoriteButton;

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div>
          <span className={styles.genre}>{book.genre}</span>
          <h3 className={styles.title}>{book.title}</h3>
        </div>
        <button
          type="button"
          className={favoriteClass}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${book.title} from reading list`
              : `Add ${book.title} to reading list`
          }
          onClick={onToggleFavorite}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
      <p className={styles.author}>{book.author}</p>
      <ul className={styles.meta}>
        <li>{book.year}</li>
        <li>{book.pages} pages</li>
        <li>{book.difficulty}</li>
      </ul>
      <button type="button" className={styles.detailsButton} onClick={onShowDetails}>
        About this book
      </button>
    </article>
  );
}
