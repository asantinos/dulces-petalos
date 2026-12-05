import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductRepository } from '@/features/products/infrastructure/apiProductRepository';
import { ProductDetail } from '@/features/products/ui/ProductDetail/ProductDetail';
import { formatPrice } from '@/shared/lib/formatPrice';
import { Breadcrumbs } from '@/shared/ui/Breadcrumbs/Breadcrumbs';

// One page per product of the API, generated at build time. They are refreshed with the data,
// every hour, and a product added later is generated on its first visit.
export async function generateStaticParams() {
  const products = await getProductRepository().findAll();
  return products.map((product) => ({ id: product.id }));
}

// generateMetadata and the page ask for the same product, but Next.js reuses the request, so the
// API receives only one.
async function getProduct(id: string) {
  const product = await getProductRepository().findById(id);
  if (!product) notFound();
  return product;
}

export async function generateMetadata({ params }: PageProps<'/product/[id]'>): Promise<Metadata> {
  const product = await getProduct((await params).id);
  return {
    title: product.name,
    description: `${product.name} (${product.binomialName}) por ${formatPrice(product.price)} en Dulces Pétalos.`,
  };
}

export default async function ProductPage({ params }: PageProps<'/product/[id]'>) {
  const product = await getProduct((await params).id);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: product.name }]} />
      <ProductDetail product={product} />
    </>
  );
}
