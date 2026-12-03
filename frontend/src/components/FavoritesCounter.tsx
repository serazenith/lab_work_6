import styles from "./FavoritesCounter.module.css";

interface FavoritesCounterProps {
  count: number;
}

export default function FavoritesCounter({ count }: FavoritesCounterProps) {
  return (
    <p className={styles.counter} aria-live="polite">
      ♥ Reading list <span className={styles.count}>{count}</span>
    </p>
  );
}
