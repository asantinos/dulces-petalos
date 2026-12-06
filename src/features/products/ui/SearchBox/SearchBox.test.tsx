import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest';
import { SearchBox } from './SearchBox';

// The search box navigates with the Next.js router, which only exists inside the app.
const { replace } = vi.hoisted(() => ({ replace: vi.fn() }));
vi.mock('next/navigation', () => ({ useRouter: () => ({ replace }) }));

const DEBOUNCE_MS = 300;

// Fake timers, so the tests decide when the 300 ms of the debounce pass. shouldAdvanceTime lets
// them also follow real time: after each user-event action, Testing Library waits for a
// setTimeout(0) and only knows how to advance Jest's fake timers, so without it the tests hang.
beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
});

// After each test: back to real timers and a clean router mock.
afterEach(() => {
  vi.useRealTimers();
  replace.mockReset();
});

function setup(query = '') {
  // user-event waits between keystrokes: with fake timers, it has to advance them itself.
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  const view = render(<SearchBox query={query} />);
  const input = screen.getByRole('searchbox', { name: 'Buscar por nombre o nombre científico' });
  return { user, input, ...view };
}

function waitForDebounce(ms = DEBOUNCE_MS) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

/** Like the page: the HTML of the server first, the text the user types before the JavaScript
 *  loads, and then React hydrating the box. */
async function hydrateWithTypedText(query: string, typedText: string) {
  const container = document.createElement('div');
  container.innerHTML = renderToString(<SearchBox query={query} />);
  document.body.append(container);
  container.querySelector('input')!.value = typedText;

  const root = await act(async () => hydrateRoot(container, <SearchBox query={query} />));

  // Testing Library only cleans up what it renders itself.
  onTestFinished(() => {
    act(() => root.unmount());
    container.remove();
  });
}

describe('SearchBox', () => {
  it('shows the query of the URL', () => {
    const { input } = setup('rosa');

    expect(input).toHaveValue('rosa');
  });

  it('shows the placeholder of the design', () => {
    const { input } = setup();

    expect(input).toHaveAttribute('placeholder', 'Busca en nuestra tienda');
  });

  it('searches 300 ms after the user stops typing', async () => {
    const { user, input } = setup();

    await user.type(input, 'ro');
    waitForDebounce(200);
    await user.type(input, 'sa');
    waitForDebounce(200);
    expect(replace).not.toHaveBeenCalled();

    waitForDebounce(100);
    expect(replace).toHaveBeenCalledOnce();
    expect(replace).toHaveBeenCalledWith('/?q=rosa', { scroll: false });
  });

  it('encodes the query in the URL', async () => {
    const { user, input } = setup();

    await user.type(input, 'rosa & co');
    waitForDebounce();

    expect(replace).toHaveBeenCalledWith('/?q=rosa+%26+co', { scroll: false });
  });

  it('removes the spaces around the query', async () => {
    const { user, input } = setup();

    await user.type(input, '  rosa  ');
    waitForDebounce();

    expect(replace).toHaveBeenCalledWith('/?q=rosa', { scroll: false });
  });

  it('goes back to the list without a query when the box is emptied', async () => {
    const { user, input } = setup('rosa');

    await user.clear(input);
    waitForDebounce();

    expect(replace).toHaveBeenCalledWith('/', { scroll: false });
  });

  it('searches at once with Enter', async () => {
    const { user, input } = setup();

    await user.type(input, 'aloe{Enter}');
    expect(replace).toHaveBeenCalledOnce();
    expect(replace).toHaveBeenCalledWith('/?q=aloe', { scroll: false });

    waitForDebounce();
    expect(replace).toHaveBeenCalledOnce();
  });

  it('shows the new query when the URL changes from outside', () => {
    const { input, rerender } = setup('rosa');

    rerender(<SearchBox query="" />);

    expect(input).toHaveValue('');
  });

  it('keeps what the user is typing when the URL catches up with an earlier search', async () => {
    const { user, input, rerender } = setup();

    await user.type(input, 'rosa');
    waitForDebounce();
    await user.type(input, ' d');
    rerender(<SearchBox query="rosa" />);

    expect(input).toHaveValue('rosa d');
  });

  it('searches the text typed before the page became interactive', async () => {
    await hydrateWithTypedText('', 'rosa');

    waitForDebounce();
    expect(replace).toHaveBeenCalledOnce();
    expect(replace).toHaveBeenCalledWith('/?q=rosa', { scroll: false });
  });

  it("doesn't search when the page loads with the query of the URL in the box", async () => {
    await hydrateWithTypedText('rosa', 'rosa');

    waitForDebounce();
    expect(replace).not.toHaveBeenCalled();
  });
});
