import Image from 'next/image';
import Link from 'next/link';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.header__link}>
        <Image src="/logo.svg" alt="Dulces Pétalos" width={50} height={50} loading="eager" />
      </Link>
    </header>
  );
}
