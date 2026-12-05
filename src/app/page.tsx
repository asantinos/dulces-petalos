import { searchProducts } from '@/features/products/application/searchProducts';
import { getProductRepository } from '@/features/products/infrastructure/apiProductRepository';
import { SearchBox } from '@/features/products/ui/SearchBox/SearchBox';
import { VisuallyHidden } from '@/shared/ui/VisuallyHidden/VisuallyHidden';

export default async function Home({ searchParams }: PageProps<'/'>) {
  const { q } = await searchParams;
  // ?q=a&q=b gives a list: the search uses the first one.
  const query = (Array.isArray(q) ? q[0] : q) ?? '';
  const products = await searchProducts(getProductRepository(), query);

  return (
    <>
      <VisuallyHidden as="h1">Dulces Pétalos</VisuallyHidden>
      <SearchBox query={query} />
      {/* Temporary: step 18 replaces this list with the grid of product cards. */}
      <ul>
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </>
  );
}
