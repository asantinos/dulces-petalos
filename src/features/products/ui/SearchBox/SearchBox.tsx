'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useEffectEvent, useRef, type ChangeEvent, type FormEvent } from 'react';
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

  // Text typed before the page became interactive didn't search: React wasn't listening yet, and
  // now it doesn't take that text as a change. So when the box loads, if its text isn't the query
  // of the URL, it searches it as if the user had just typed it.
  const searchTextTypedBeforeLoad = useEffectEvent(() => {
    const value = inputRef.current?.value ?? '';
    if (value.trim() !== sentQuery.current) {
      scheduleSearch(value);
    }
  });

  useEffect(() => {
    searchTextTypedBeforeLoad();
  }, []);

  function scheduleSearch(value: string) {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => search(value), DEBOUNCE_MS);
  }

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
    scheduleSearch(event.target.value);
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
