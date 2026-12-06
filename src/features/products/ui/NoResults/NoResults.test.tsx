import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NoResults } from './NoResults';

describe('NoResults', () => {
  it('announces that no product matches the search', () => {
    render(<NoResults query="zzz" />);

    expect(screen.getByRole('status')).toHaveTextContent(
      'No hay productos que coincidan con «zzz».',
    );
  });

  it('suggests searching by another name', () => {
    render(<NoResults query="zzz" />);

    expect(
      screen.getByText('Prueba con otro nombre o con el nombre científico.'),
    ).toBeInTheDocument();
  });

  it('links to all the products', () => {
    render(<NoResults query="zzz" />);

    expect(screen.getByRole('link', { name: 'Ver todos los productos' })).toHaveAttribute(
      'href',
      '/',
    );
  });
});
