'use client'; // Error boundaries must be Client Components.

import { useEffect } from 'react';
import { PageMessage } from '@/shared/ui/PageMessage/PageMessage';

/** Shown when a page fails, for example when the API doesn't respond. The header stays. */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageMessage
      title="No hemos podido cargar la página"
      description="Ha fallado la conexión con la tienda. Vuelve a intentarlo en unos segundos."
      // retry asks for the data again and renders the page again.
      action={{ label: 'Reintentar', onClick: retry }}
    />
  );
}
