import type { ReactNode } from 'react';
import styles from './VisuallyHidden.module.css';

interface VisuallyHiddenProps {
  /** The element to render. A span by default. */
  as?: 'span' | 'h1' | 'h2';
  children: ReactNode;
}

/** Text that screen readers read but the page doesn't show. */
export function VisuallyHidden({ as: Element = 'span', children }: VisuallyHiddenProps) {
  return <Element className={styles['visually-hidden']}>{children}</Element>;
}
