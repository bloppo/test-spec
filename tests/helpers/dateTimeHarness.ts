import { act } from '@testing-library/react';
import { vi } from 'vitest';

export const installFakeNow = (isoTimestamp: string | Date) => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(isoTimestamp));
};

export const advanceFakeClock = (milliseconds: number) => {
  act(() => {
    vi.advanceTimersByTime(milliseconds);
  });
};

export const restoreRealClock = () => {
  vi.useRealTimers();
};

