import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '../../src/App';
import { formatLocalDate, formatLocalTime } from '../../src/features/notes/utils/dateTime';
import { MockLocalStorage, replaceWindowLocalStorage } from '../helpers/localStorage';

afterEach(() => {
  vi.useRealTimers();
});

describe('UI contract: date and time display', () => {
  it('shows the current local date and time immediately on the main screen', () => {
    const now = new Date('2026-05-02T12:34:56.000Z');
    vi.useFakeTimers();
    vi.setSystemTime(now);

    replaceWindowLocalStorage(new MockLocalStorage());
    render(<App />);

    expect(screen.getByLabelText('Current local date')).toHaveTextContent(formatLocalDate(now));
    expect(screen.getByLabelText('Current local time')).toHaveTextContent(formatLocalTime(now));
    expect(screen.getByRole('button', { name: '+ New note' })).toBeInTheDocument();
  });
});

