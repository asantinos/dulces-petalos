'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, type ChangeEvent, type FormEvent } from 'react';
import { SearchIcon } from '@/shared/ui/icons/SearchIcon';
import styles from './SearchBox.module.css';

const DEBOUNCE_MS = 300;

/** The search of the product list. It keeps the query in the URL, as ?q=. */
export function SearchBox({ query }: { query: string }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const sentQuery = useRef(query);
  const timer = useRef<number | undefined>(undefined);

  // The URL can also change from outside, for example with the logo, which links to "/". Then the
  // box shows the new query, unless it is the one the box just sent.
  useEffect(() => {
    if (query !== sentQuery.current && inputRef.current) {
      inputRef.current.value = query;
      sentQuery.current = query;
    }
  }, [query]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function search(value: string) {
    window.clearTimeout(timer.current);
    const nextQuery = value.trim();
    sentQuery.current = nextQuery;
    // replace, so each search doesn't add an entry to the browser history
    router.replace(nextQuery ? `/?${new URLSearchParams({ q: nextQuery })}` : '/', {
      scroll: false,
    });
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { value } = event.target;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => search(value), DEBOUNCE_MS);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    search(inputRef.current?.value ?? '');
  }

  // Without JavaScript, the form still searches: it sends ?q= to "/" as a normal GET form.
  return (
    <form action="/" role="search" className={styles['search-box']} onSubmit={handleSubmit}>
      <SearchIcon className={styles['search-box__icon']} />
      <input
        ref={inputRef}
        type="search"
        name="q"
        defaultValue={query}
        placeholder="Busca en nuestra tienda"
        aria-label="Buscar por nombre o nombre científico"
        className={styles['search-box__input']}
        onChange={handleChange}
      />
    </form>
  );
}
