import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { formatLocalDate, formatLocalTime } from '../../src/features/notes/utils/dateTime';
import { advanceFakeClock, installFakeNow, restoreRealClock } from '../helpers/dateTimeHarness';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

afterEach(() => {
  restoreRealClock();
});

describe('UI contract: date and time display', () => {
  it('shows the current local date and time immediately on the main screen', () => {
    const now = new Date('2026-05-02T12:34:56.000Z');
    installFakeNow(now);

    renderNotesWorkspace();

    expect(screen.getByLabelText('Current local date')).toHaveTextContent(formatLocalDate(now));
    expect(screen.getByLabelText('Current local time')).toHaveTextContent(formatLocalTime(now));
    expect(screen.getByTestId('header-date-time-region')).toContainElement(screen.getByTestId('date-time-display'));
    expect(screen.getByRole('button', { name: '+ New note' })).toBeInTheDocument();
  });

  it('refreshes visible time across minute boundaries and stops updates after unmount', () => {
    const start = new Date('2026-05-02T23:59:59.000Z');
    installFakeNow(start);

    const view = renderNotesWorkspace();
    const timeDisplay = screen.getByLabelText('Current local time');
    const dateDisplay = screen.getByLabelText('Current local date');

    expect(timeDisplay).toHaveTextContent(formatLocalTime(start));
    expect(dateDisplay).toHaveTextContent(formatLocalDate(start));

    advanceFakeClock(60_000);
    const nextTick = new Date(start.getTime() + 60_000);
    expect(timeDisplay).toHaveTextContent(formatLocalTime(nextTick));
    expect(dateDisplay).toHaveTextContent(formatLocalDate(nextTick));

    view.unmount();
    const frozen = timeDisplay.textContent;
    advanceFakeClock(120_000);
    expect(timeDisplay.textContent).toBe(frozen);
  });

  it('keeps readable responsive class structure without obscuring primary controls', () => {
    renderNotesWorkspace();

    expect(screen.getByTestId('date-time-display')).toBeInTheDocument();
    expect(screen.getByText('Date')).toHaveClass('date-time-display__label');
    expect(screen.getByText('Time')).toHaveClass('date-time-display__label');
    expect(screen.getByTestId('header-primary-actions')).toContainElement(
      screen.getByRole('button', { name: '+ New note' }),
    );
  });
});

