import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PageMessage } from './PageMessage';

describe('PageMessage', () => {
  it('shows the title as the main heading', () => {
    render(
      <PageMessage title="Título" description="Descripción" action={{ label: 'Ir', href: '/' }} />,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Título' })).toBeInTheDocument();
  });

  it('shows the description', () => {
    render(
      <PageMessage title="Título" description="Descripción" action={{ label: 'Ir', href: '/' }} />,
    );

    expect(screen.getByText('Descripción')).toBeInTheDocument();
  });

  it('shows an action with an address as a link', () => {
    render(
      <PageMessage
        title="Título"
        description="Descripción"
        action={{ label: 'Ver todos los productos', href: '/' }}
      />,
    );

    expect(screen.getByRole('link', { name: 'Ver todos los productos' })).toHaveAttribute(
      'href',
      '/',
    );
  });

  it('shows an action with a handler as a button that calls it', async () => {
    const onClick = vi.fn();
    render(
      <PageMessage
        title="Título"
        description="Descripción"
        action={{ label: 'Reintentar', onClick }}
      />,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(onClick).toHaveBeenCalledOnce();
  });
});
