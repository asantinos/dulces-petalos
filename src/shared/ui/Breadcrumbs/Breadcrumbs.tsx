import Link from 'next/link';
import { ChevronRightIcon } from '@/shared/ui/icons/ChevronRightIcon';
import styles from './Breadcrumbs.module.css';

export interface BreadcrumbItem {
  label: string;
  /** The page the item links to. The current page, the last item, has none. */
  href?: string;
}

/** The path from the home page to the current page. */
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Migas de pan">
      <ol className={styles['breadcrumbs']}>
        {items.map((item, index) => (
          <li key={item.label} className={styles['breadcrumbs__item']}>
            {index > 0 && <ChevronRightIcon className={styles['breadcrumbs__separator']} />}
            {item.href ? (
              <Link href={item.href} className={styles['breadcrumbs__link']}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
