import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Breadcrumbs } from './Breadcrumbs';

const items = [{ label: 'Inicio', href: '/' }, { label: 'Aloe' }];

describe('Breadcrumbs', () => {
  it('is a navigation landmark named "Migas de pan"', () => {
    render(<Breadcrumbs items={items} />);

    expect(screen.getByRole('navigation', { name: 'Migas de pan' })).toBeInTheDocument();
  });

  it('shows the items in order, in a list', () => {
    render(<Breadcrumbs items={items} />);

    const listItems = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(listItems.map((item) => item.textContent)).toEqual(['Inicio', 'Aloe']);
  });

  it('links the items that have a page', () => {
    render(<Breadcrumbs items={items} />);

    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');
  });

  it('marks the last item as the current page, without a link', () => {
    render(<Breadcrumbs items={items} />);

    expect(screen.getByText('Aloe')).toHaveAttribute('aria-current', 'page');
    expect(screen.queryByRole('link', { name: 'Aloe' })).not.toBeInTheDocument();
  });
});
