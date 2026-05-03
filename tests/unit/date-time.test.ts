import { describe, expect, it } from 'vitest';
import { formatLocalDate, formatLocalTime } from '../../src/features/notes/utils/dateTime';

describe('Unit: date/time formatting', () => {
  it('formats the local date using the same locale-aware full-date contract as Intl', () => {
    const value = new Date('2026-05-02T12:34:56.000Z');

    expect(formatLocalDate(value)).toBe(
      new Intl.DateTimeFormat(undefined, { dateStyle: 'full' }).format(value),
    );
  });

  it('formats the local time using the same locale-aware medium-time contract as Intl', () => {
    const value = new Date('2026-05-02T12:34:56.000Z');

    expect(formatLocalTime(value)).toBe(
      new Intl.DateTimeFormat(undefined, { timeStyle: 'medium' }).format(value),
    );
  });
});

