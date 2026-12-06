import { Suspense } from 'react';
import { searchProducts } from '@/features/products/application/searchProducts';
import { getProductRepository } from '@/features/products/infrastructure/apiProductRepository';
import { NoResults } from '@/features/products/ui/NoResults/NoResults';
import { ProductGrid } from '@/features/products/ui/ProductGrid/ProductGrid';
import { ProductGridSkeleton } from '@/features/products/ui/ProductGridSkeleton/ProductGridSkeleton';
import { getResultsMessage } from '@/features/products/ui/resultsMessage';
import { SearchBox } from '@/features/products/ui/SearchBox/SearchBox';
import { VisuallyHidden } from '@/shared/ui/VisuallyHidden/VisuallyHidden';

export default async function Home({ searchParams }: PageProps<'/'>) {
  const { q } = await searchParams;
  // ?q=a&q=b gives a list: the search uses the first one.
  const query = (Array.isArray(q) ? q[0] : q) ?? '';

  // The search box shows at once and the products arrive later, with the skeleton meanwhile. Not
  // a loading.tsx, which would replace the search box too on every search (see docs/decisions.md).
  // While a search loads, React keeps the previous results on screen.
  return (
    <>
      <VisuallyHidden as="h1">Dulces Pétalos</VisuallyHidden>
      <SearchBox query={query} />
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductResults query={query} />
      </Suspense>
    </>
  );
}

async function ProductResults({ query }: { query: string }) {
  const products = await searchProducts(getProductRepository(), query);

  // The status stays in the page from one search to the next and only its text changes, so screen
  // readers announce each result. A role="status" that appears with its text isn't always read.
  return (
    <>
      <VisuallyHidden role="status">{getResultsMessage(products.length, query)}</VisuallyHidden>
      {products.length > 0 ? <ProductGrid products={products} /> : <NoResults query={query} />}
    </>
  );
}
