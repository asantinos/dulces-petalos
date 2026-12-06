import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Product } from '../../domain/product';
import { ProductGrid } from './ProductGrid';

function makeProduct(id: string, name: string): Product {
  return {
    id,
    name,
    binomialName: `${name} binomialis`,
    price: 5,
    imgUrl: `https://dulces-petalos.jakala.es/images/${id}.jpeg`,
    wateringsPerWeek: 1,
    fertilizerType: 'nitrogen',
    heightInCm: 20,
  };
}

const products = [
  makeProduct('1', 'Orquídea'),
  makeProduct('2', 'Rosa'),
  makeProduct('3', 'Girasol'),
  makeProduct('4', 'Aloe'),
];

describe('ProductGrid', () => {
  it('shows a list item for each product, in order', () => {
    render(<ProductGrid products={products} />);

    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items).toHaveLength(4);
    expect(items.map((item) => within(item).getByRole('heading').textContent)).toEqual([
      'Orquídea',
      'Rosa',
      'Girasol',
      'Aloe',
    ]);
  });

  it('says that it is a list, which Safari forgets for a list without bullets', () => {
    render(<ProductGrid products={products} />);

    expect(screen.getByRole('list')).toHaveAttribute('role', 'list');
  });

  it('loads the images of the first row eagerly and the rest lazily', () => {
    const { container } = render(<ProductGrid products={products} />);

    const images = Array.from(container.querySelectorAll('img'));
    expect(images.map((image) => image.getAttribute('loading'))).toEqual([
      'eager',
      'eager',
      'eager',
      'lazy',
    ]);
  });

  it('asks the browser to load the image of the first product before the others', () => {
    const { container } = render(<ProductGrid products={products} />);

    const images = Array.from(container.querySelectorAll('img'));
    expect(images.map((image) => image.getAttribute('fetchpriority'))).toEqual([
      'high',
      null,
      null,
      null,
    ]);
  });
});
