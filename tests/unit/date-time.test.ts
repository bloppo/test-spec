import { describe, expect, it } from 'vitest';
import { formatLocalDate, formatLocalTime } from '../../src/features/notes/utils/dateTime';

describe('Unit: date/time formatting', () => {
  it('formats the local date using the same locale-aware full-date contract as Intl', () => {
    const value = new Date('2026-05-02T12:34:56.000Z');

    expect(formatLocalDate(value)).toBe(
      new Intl.DateTimeFormat(undefined, { dateStyle: 'full' }).format(value),
    );
  });

  it('formats the local time using the same locale-aware short-time contract as Intl', () => {
    const value = new Date('2026-05-02T12:34:56.000Z');

    expect(formatLocalTime(value)).toBe(
      new Intl.DateTimeFormat(undefined, { timeStyle: 'short' }).format(value),
    );
  });

  it('supports explicit locale and time-zone formatting context', () => {
    const value = new Date('2026-12-31T23:59:59.000Z');

    expect(formatLocalDate(value, 'en-GB', 'UTC')).toBe(
      new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeZone: 'UTC' }).format(value),
    );
    expect(formatLocalTime(value, 'en-GB', 'UTC')).toBe(
      new Intl.DateTimeFormat('en-GB', { timeStyle: 'short', timeZone: 'UTC' }).format(value),
    );
  });
});

