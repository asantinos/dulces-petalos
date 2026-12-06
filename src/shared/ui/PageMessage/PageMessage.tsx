import Link from 'next/link';
import styles from './PageMessage.module.css';

/** A link when it has an address, a button when it has a handler. */
type PageMessageAction = { label: string; href: string } | { label: string; onClick: () => void };

interface PageMessageProps {
  title: string;
  description: string;
  action: PageMessageAction;
}

/** A page that only shows a message, such as the 404 or the error page, with one action. */
export function PageMessage({ title, description, action }: PageMessageProps) {
  return (
    <div className={styles['page-message']}>
      <h1 className={styles['page-message__title']}>{title}</h1>
      <p className={styles['page-message__description']}>{description}</p>
      {'href' in action ? (
        <Link href={action.href} className={styles['page-message__action']}>
          {action.label}
        </Link>
      ) : (
        <button type="button" onClick={action.onClick} className={styles['page-message__action']}>
          {action.label}
        </button>
      )}
    </div>
  );
}
