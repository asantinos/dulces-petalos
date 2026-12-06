import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Product } from '../../domain/product';
import { ProductCard } from './ProductCard';

const orchid: Product = {
  id: 'ZmGrkLRPXOTpxsU4jjAcv',
  name: 'Orquídea',
  binomialName: 'Ophrys tenthredinifera',
  price: 4.95,
  imgUrl: 'https://dulces-petalos.jakala.es/images/ophrysTenthredinifera.jpeg',
  wateringsPerWeek: 1,
  fertilizerType: 'nitrogen',
  heightInCm: 15,
};

describe('ProductCard', () => {
  it('shows the name as a heading', () => {
    render(<ProductCard product={orchid} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Orquídea' })).toBeInTheDocument();
  });

  it('links to the product detail with a single link named after the product', () => {
    render(<ProductCard product={orchid} />);

    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.getByRole('link', { name: 'Orquídea' })).toHaveAttribute(
      'href',
      '/product/ZmGrkLRPXOTpxsU4jjAcv',
    );
  });

  it('shows the scientific name', () => {
    render(<ProductCard product={orchid} />);

    expect(screen.getByText('Ophrys tenthredinifera')).toBeInTheDocument();
  });

  it('shows the price in the format of the designs', () => {
    render(<ProductCard product={orchid} />);

    expect(screen.getByText('€4.95')).toBeInTheDocument();
  });

  it('shows the image as decorative, because the heading already names the product', () => {
    const { container } = render(<ProductCard product={orchid} />);

    expect(container.querySelector('img')).toHaveAttribute('alt', '');
  });

  it('loads the image lazily by default', () => {
    const { container } = render(<ProductCard product={orchid} />);

    expect(container.querySelector('img')).toHaveAttribute('loading', 'lazy');
  });

  it('loads the image eagerly when asked', () => {
    const { container } = render(<ProductCard product={orchid} eager />);

    expect(container.querySelector('img')).toHaveAttribute('loading', 'eager');
  });

  it("doesn't ask the browser to load the image before others by default", () => {
    const { container } = render(<ProductCard product={orchid} />);

    expect(container.querySelector('img')).not.toHaveAttribute('fetchpriority');
  });

  it('asks the browser to load the image before others when asked', () => {
    const { container } = render(<ProductCard product={orchid} eager highPriority />);

    expect(container.querySelector('img')).toHaveAttribute('fetchpriority', 'high');
  });
});
