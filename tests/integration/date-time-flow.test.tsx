import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '../../src/App';
import { formatLocalTime } from '../../src/features/notes/utils/dateTime';
import { MockLocalStorage, replaceWindowLocalStorage } from '../helpers/localStorage';

afterEach(() => {
  vi.useRealTimers();
});

describe('Integration: date and time display', () => {
  it('updates the displayed time automatically without requiring refresh', () => {
    const start = new Date('2026-05-02T12:34:56.000Z');
    vi.useFakeTimers();
    vi.setSystemTime(start);

    replaceWindowLocalStorage(new MockLocalStorage());
    render(<App />);

    const timeDisplay = screen.getByLabelText('Current local time');
    expect(timeDisplay).toHaveTextContent(formatLocalTime(start));

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    const next = new Date(start.getTime() + 1000);
    expect(timeDisplay).toHaveTextContent(formatLocalTime(next));
  });
});
