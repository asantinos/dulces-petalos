import Link from 'next/link';
import styles from './NoResults.module.css';

/** The message of a search that finds no product. */
export function NoResults({ query }: { query: string }) {
  // role="status": screen readers announce the message when it appears.
  return (
    <div role="status" className={styles['no-results']}>
      <p className={styles['no-results__message']}>No hay productos que coincidan con «{query}».</p>
      <p className={styles['no-results__hint']}>
        Prueba con otro nombre o con el nombre científico.
      </p>
      <Link href="/" className={styles['no-results__link']}>
        Ver todos los productos
      </Link>
    </div>
  );
}
