import { VisuallyHidden } from '@/shared/ui/VisuallyHidden/VisuallyHidden';
// The columns of the real grid, so that both grids change at the same widths.
import gridStyles from '../ProductGrid/ProductGrid.module.css';
import styles from './ProductGridSkeleton.module.css';

// Two rows on desktop.
const PLACEHOLDER_CARDS = 6;

/** The product grid while the products load: grey cards the size of the real ones. */
export function ProductGridSkeleton() {
  return (
    <div role="status">
      <VisuallyHidden>Cargando productos…</VisuallyHidden>
      <ul className={gridStyles['product-grid']} aria-hidden="true">
        {Array.from({ length: PLACEHOLDER_CARDS }, (_, index) => (
          <li key={index} className={styles['product-grid-skeleton__card']}>
            <div className={styles['product-grid-skeleton__name']} />
            <div className={styles['product-grid-skeleton__binomial-name']} />
            <div className={styles['product-grid-skeleton__image']} />
          </li>
        ))}
      </ul>
    </div>
  );
}
