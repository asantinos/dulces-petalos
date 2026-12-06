import Link from 'next/link';
import { getResultsMessage } from '../resultsMessage';
import styles from './NoResults.module.css';

/** The message of a search that finds no product. */
export function NoResults({ query }: { query: string }) {
  // Not a role="status": the results status of the list page announces the same message (see
  // docs/decisions.md).
  return (
    <div className={styles['no-results']}>
      <p className={styles['no-results__message']}>{getResultsMessage(0, query)}</p>
      <p className={styles['no-results__hint']}>
        Prueba con otro nombre o con el nombre científico.
      </p>
      <Link href="/" className={styles['no-results__link']}>
        Ver todos los productos
      </Link>
    </div>
  );
}
