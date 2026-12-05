import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Product } from '../../domain/product';
import { ProductDetail } from './ProductDetail';

const aloe: Product = {
  id: 'meQvyTcXACAwWn3wCKSw6',
  name: 'Aloe',
  binomialName: 'Aloe vera',
  price: 3.25,
  imgUrl: 'https://dulces-petalos.jakala.es/images/aloeVera.jpeg',
  wateringsPerWeek: 1,
  fertilizerType: 'phosphorus',
  heightInCm: 60,
};

describe('ProductDetail', () => {
  it('shows the name as the main heading', () => {
    render(<ProductDetail product={aloe} />);

    expect(screen.getByRole('heading', { level: 1, name: 'Aloe' })).toBeInTheDocument();
  });

  it('shows the scientific name', () => {
    render(<ProductDetail product={aloe} />);

    expect(screen.getByText('Aloe vera')).toBeInTheDocument();
  });

  it('shows the price in the format of the designs', () => {
    render(<ProductDetail product={aloe} />);

    expect(screen.getByText('€3.25')).toBeInTheDocument();
  });

  it('shows the care instructions in a list', () => {
    render(<ProductDetail product={aloe} />);

    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items.map((item) => item.textContent)).toEqual([
      'Regar 1 vez por semana',
      'Fertilizar con fósforo',
    ]);
  });

  it('shows the add to cart button', () => {
    render(<ProductDetail product={aloe} />);

    expect(screen.getByRole('button', { name: 'Añadir al carrito' })).toHaveAttribute(
      'type',
      'button',
    );
  });

  it('shows the image as decorative, because the heading already names the product', () => {
    const { container } = render(<ProductDetail product={aloe} />);

    expect(container.querySelector('img')).toHaveAttribute('alt', '');
  });
});
