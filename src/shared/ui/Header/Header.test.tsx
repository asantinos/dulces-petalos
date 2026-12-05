import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Header } from './Header';

describe('Header', () => {
  it('shows the logo', () => {
    render(<Header />);

    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('img', { name: 'Dulces Pétalos' })).toBeInTheDocument();
  });

  it('links the logo to the home page', () => {
    render(<Header />);

    expect(screen.getByRole('link', { name: 'Dulces Pétalos' })).toHaveAttribute('href', '/');
  });
});
