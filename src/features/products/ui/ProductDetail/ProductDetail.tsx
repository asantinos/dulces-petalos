import Image from 'next/image';
import { formatPrice } from '@/shared/lib/formatPrice';
import type { Product } from '../../domain/product';
import { getCareInstructions } from '../careInstructions';
import styles from './ProductDetail.module.css';

// The width of the image: the whole screen on mobile, and half the page from 48rem, 600px at most.
const IMAGE_SIZES = '(min-width: 75rem) 37.5rem, (min-width: 48rem) 50vw, 100vw';

/** The detail of a product: image, names, price, care and the add to cart button. */
export function ProductDetail({ product }: { product: Product }) {
  return (
    <article className={styles['product-detail']}>
      {/* Decorative: the heading already names the product. The API doesn't give the size of the
          image, so width and height only reserve its space while it loads (see the CSS). It is
          the largest image of the page, so it loads first. */}
      <Image
        src={product.imgUrl}
        alt=""
        width={600}
        height={900}
        sizes={IMAGE_SIZES}
        loading="eager"
        fetchPriority="high"
        className={styles['product-detail__image']}
      />
      <div className={styles['product-detail__info']}>
        <h1 className={styles['product-detail__name']}>{product.name}</h1>
        <p className={styles['product-detail__binomial-name']}>{product.binomialName}</p>
        <p className={styles['product-detail__price']}>{formatPrice(product.price)}</p>
        <ul className={styles['product-detail__care']}>
          {getCareInstructions(product).map((instruction) => (
            <li key={instruction}>{instruction}</li>
          ))}
        </ul>
        {/* The cart is out of scope: the button is shown but does nothing. */}
        <button type="button" className={styles['product-detail__cart-button']}>
          Añadir al carrito
        </button>
      </div>
    </article>
  );
}
