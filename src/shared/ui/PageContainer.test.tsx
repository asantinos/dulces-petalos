import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PageContainer } from './PageContainer';

describe('PageContainer', () => {
  it('renders the content of the page inside main', () => {
    render(
      <PageContainer>
        <p>Contenido</p>
      </PageContainer>,
    );

    expect(screen.getByRole('main')).toHaveTextContent('Contenido');
  });
});
