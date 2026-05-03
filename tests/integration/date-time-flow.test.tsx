import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { formatLocalDate, formatLocalTime } from '../../src/features/notes/utils/dateTime';
import { advanceFakeClock, installFakeNow, restoreRealClock } from '../helpers/dateTimeHarness';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

afterEach(() => {
  restoreRealClock();
});

describe('Integration: date and time display', () => {
  it('updates the displayed time automatically when a new minute starts', () => {
    const start = new Date('2026-05-02T12:34:56.000Z');
    installFakeNow(start);

    renderNotesWorkspace();

    const timeDisplay = screen.getByLabelText('Current local time');
    expect(timeDisplay).toHaveTextContent(formatLocalTime(start));

    advanceFakeClock(60_000);

    const next = new Date(start.getTime() + 60_000);
    expect(timeDisplay).toHaveTextContent(formatLocalTime(next));
  });

  it('rolls date at local midnight while continuing automatic updates', () => {
    const start = new Date('2026-05-02T23:59:59.000Z');
    installFakeNow(start);

    renderNotesWorkspace();

    const dateDisplay = screen.getByLabelText('Current local date');
    const timeDisplay = screen.getByLabelText('Current local time');
    expect(dateDisplay).toHaveTextContent(formatLocalDate(start));
    expect(timeDisplay).toHaveTextContent(formatLocalTime(start));

    advanceFakeClock(1000);
    const nextDay = new Date(start.getTime() + 1000);
    expect(dateDisplay).toHaveTextContent(formatLocalDate(nextDay));
    expect(timeDisplay).toHaveTextContent(formatLocalTime(nextDay));
  });

  it('keeps header controls and date-time display visible in shared layout', () => {
    renderNotesWorkspace();

    expect(screen.getByTestId('header-date-time-region')).toContainElement(screen.getByTestId('date-time-display'));
    expect(screen.getByRole('button', { name: '+ New note' })).toBeVisible();
    expect(screen.getByLabelText('Current local time')).toHaveClass('date-time-display__value');
  });
});
