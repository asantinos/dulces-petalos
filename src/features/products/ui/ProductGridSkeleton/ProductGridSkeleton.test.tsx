import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProductGridSkeleton } from './ProductGridSkeleton';

describe('ProductGridSkeleton', () => {
  it('announces that the products are loading', () => {
    render(<ProductGridSkeleton />);

    expect(screen.getByRole('status')).toHaveTextContent('Cargando productos…');
  });

  it('shows six placeholder cards, hidden from screen readers', () => {
    const { container } = render(<ProductGridSkeleton />);

    expect(container.querySelectorAll('li')).toHaveLength(6);
    expect(container.querySelector('ul')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
