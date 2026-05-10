import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

if (!('ResizeObserver' in globalThis)) {
  globalThis.ResizeObserver = ResizeObserverMock as unknown as typeof ResizeObserver;
}

Object.defineProperty(window.HTMLElement.prototype, 'offsetWidth', {
  configurable: true,
  value: 1024,
});

Object.defineProperty(window.HTMLElement.prototype, 'offsetHeight', {
  configurable: true,
  value: 768,
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  window.history.pushState({}, 'Test route', '/');
});
