import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { VisuallyHidden } from './VisuallyHidden';

describe('VisuallyHidden', () => {
  it('keeps the text for screen readers', () => {
    render(<VisuallyHidden>Dulces Pétalos</VisuallyHidden>);

    expect(screen.getByText('Dulces Pétalos')).toBeInTheDocument();
  });

  it('renders the element it is given', () => {
    render(<VisuallyHidden as="h1">Dulces Pétalos</VisuallyHidden>);

    expect(screen.getByRole('heading', { level: 1, name: 'Dulces Pétalos' })).toBeInTheDocument();
  });

  it('can be a status that screen readers announce', () => {
    render(<VisuallyHidden role="status">3 productos</VisuallyHidden>);

    expect(screen.getByRole('status')).toHaveTextContent('3 productos');
  });
});
