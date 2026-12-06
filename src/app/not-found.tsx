import type { Metadata } from 'next';
import { PageMessage } from '@/shared/ui/PageMessage/PageMessage';

export const metadata: Metadata = {
  title: 'Página no encontrada',
};

/** Shown for a product that doesn't exist and for any address that isn't a page. */
export default function NotFound() {
  return (
    <PageMessage
      title="No encontramos esta página"
      description="Puede que el producto ya no esté a la venta o que la dirección no sea correcta."
      action={{ label: 'Ver todos los productos', href: '/' }}
    />
  );
}
