import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@/shared/lib/formatPrice';
import { ArrowUpRightIcon } from '@/shared/ui/icons/ArrowUpRightIcon';
import type { Product } from '../../domain/product';
import styles from './ProductCard.module.css';

// The width of the image in each layout of ProductGrid: at most 22rem (352px) with 3 columns, half
// the screen with 2 and the whole screen with 1.
const IMAGE_SIZES = '(min-width: 64rem) 22rem, (min-width: 48rem) 50vw, 100vw';

interface ProductCardProps {
  product: Product;
  /** Loads the image right away, for the cards that are visible when the page loads. */
  eager?: boolean;
  /** Asks the browser to load the image before the others. */
  highPriority?: boolean;
}

/** A product of the list. The whole card links to its detail. */
export function ProductCard({ product, eager = false, highPriority = false }: ProductCardProps) {
  return (
    <article className={styles['product-card']}>
      <h2 className={styles['product-card__name']}>
        <Link href={`/product/${product.id}`} className={styles['product-card__link']}>
          {product.name}
        </Link>
      </h2>
      <p className={styles['product-card__binomial-name']}>{product.binomialName}</p>
      <div className={styles['product-card__media']}>
        {/* Decorative: the heading already names the product. */}
        <Image
          src={product.imgUrl}
          alt=""
          fill
          sizes={IMAGE_SIZES}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={highPriority ? 'high' : undefined}
          className={styles['product-card__image']}
        />
        <p className={styles['product-card__price']}>{formatPrice(product.price)}</p>
        <span className={styles['product-card__arrow']}>
          <ArrowUpRightIcon />
        </span>
      </div>
    </article>
  );
}
