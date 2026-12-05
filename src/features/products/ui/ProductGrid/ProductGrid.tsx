import type { Product } from '../../domain/product';
import { ProductCard } from '../ProductCard/ProductCard';
import styles from './ProductGrid.module.css';

// The cards of the first row are visible when the page loads, so their images load right away.
const FIRST_ROW = 3;

/** The product list: a grid of up to 3 cards per row. */
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className={styles['product-grid']}>
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} eager={index < FIRST_ROW} />
        </li>
      ))}
    </ul>
  );
}
