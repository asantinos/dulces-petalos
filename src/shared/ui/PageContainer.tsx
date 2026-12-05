import type { ReactNode } from 'react';
import styles from './PageContainer.module.css';

/** The main content of every page, centered, with the spacing of the designs. */
export function PageContainer({ children }: { children: ReactNode }) {
  return <main className={styles['page-container']}>{children}</main>;
}
