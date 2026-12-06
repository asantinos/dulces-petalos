import type { ReactNode } from 'react';
import styles from './VisuallyHidden.module.css';

interface VisuallyHiddenProps {
  /** The element to render. A span by default. */
  as?: 'span' | 'h1' | 'h2';
  /** status: screen readers announce the text each time it changes. */
  role?: 'status';
  children: ReactNode;
}

/** Text that screen readers read but the page doesn't show. */
export function VisuallyHidden({ as: Element = 'span', role, children }: VisuallyHiddenProps) {
  return (
    <Element role={role} className={styles['visually-hidden']}>
      {children}
    </Element>
  );
}
